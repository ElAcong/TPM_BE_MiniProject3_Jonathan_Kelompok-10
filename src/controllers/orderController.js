const fs = require('fs');
const path = require('path');
const prisma = require('../utils/prismaClient');

// Helper untuk menghapus file lokal dengan aman
const deleteLocalFile = (relativePath) => {
  if (!relativePath) return;
  const fullPath = path.join(__dirname, '../../', relativePath);
  if (fs.existsSync(fullPath)) {
    fs.unlink(fullPath, (err) => {
      if (err) console.error(`[CLEANUP] Gagal menghapus file ${relativePath}:`, err.message);
    });
  }
};

const getAllOrders = async (req, res, next) => {
  try {
    const orders = await prisma.supplyOrder.findMany({
      include: {
        category: { select: { id: true, name: true } },
        user: { select: { id: true, name: true, email: true } },
      },
      orderBy: { createdAt: 'desc' },
    });

    return res.status(200).json({
      success: true,
      message: 'Berhasil mengambil semua data order supply.',
      data: orders,
    });
  } catch (error) {
    return next(error);
  }
};

const getOrderById = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: 'ID order harus berupa angka yang valid.',
      });
    }

    const order = await prisma.supplyOrder.findUnique({
      where: { id },
      include: {
        category: { select: { id: true, name: true } },
        user: { select: { id: true, name: true, email: true } },
      },
    });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: `Order supply dengan ID ${id} tidak ditemukan.`,
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Berhasil mengambil detail order supply.',
      data: order,
    });
  } catch (error) {
    return next(error);
  }
};

const createOrder = async (req, res, next) => {
  const uploadedFilePath = req.file ? `uploads/${req.file.filename}` : null;

  try {
    const {
      contractorName,
      picEmail,
      materialName,
      quantity,
      fleetType,
      totalPrice,
      status,
      notes,
      categoryId,
    } = req.body;

    if (
      !contractorName ||
      !picEmail ||
      !materialName ||
      !quantity ||
      !fleetType ||
      !totalPrice ||
      !categoryId
    ) {
      deleteLocalFile(uploadedFilePath);
      return res.status(400).json({
        success: false,
        message:
          'Field wajib (contractorName, picEmail, materialName, quantity, fleetType, totalPrice, categoryId) harus diisi.',
      });
    }

    const parsedQty = Number(quantity);
    const parsedPrice = Number(totalPrice);
    const parsedCategoryId = Number(categoryId);

    if (Number.isNaN(parsedQty) || parsedQty < 1 || Number.isNaN(parsedPrice) || parsedPrice < 0 || Number.isNaN(parsedCategoryId)) {
      deleteLocalFile(uploadedFilePath);
      return res.status(400).json({
        success: false,
        message: 'quantity, totalPrice, dan categoryId harus berupa angka yang valid.',
      });
    }

    const newOrder = await prisma.supplyOrder.create({
      data: {
        contractorName: contractorName.trim(),
        picEmail: picEmail.trim(),
        materialName: materialName.trim(),
        quantity: parsedQty,
        fleetType: fleetType.trim(),
        totalPrice: parsedPrice,
        status: status ? status.trim() : 'Menunggu PO',
        notes: notes ? notes.trim() : null,
        image: uploadedFilePath,
        categoryId: parsedCategoryId,
        userId: req.user.id, // Otomatis dari JWT token
      },
      include: {
        category: { select: { id: true, name: true } },
        user: { select: { id: true, name: true, email: true } },
      },
    });

    return res.status(201).json({
      success: true,
      message: 'Order supply berhasil dibuat.',
      data: newOrder,
    });
  } catch (error) {
    // Cleanup: hapus file yang baru diunggah jika query database gagal
    deleteLocalFile(uploadedFilePath);
    return next(error);
  }
};

const updateOrder = async (req, res, next) => {
  const newUploadedFilePath = req.file ? `uploads/${req.file.filename}` : null;

  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      deleteLocalFile(newUploadedFilePath);
      return res.status(400).json({
        success: false,
        message: 'ID order harus berupa angka yang valid.',
      });
    }

    const existingOrder = await prisma.supplyOrder.findUnique({ where: { id } });
    if (!existingOrder) {
      deleteLocalFile(newUploadedFilePath);
      return res.status(404).json({
        success: false,
        message: `Order supply dengan ID ${id} tidak ditemukan.`,
      });
    }

    // Cek Ownership (403 Forbidden jika bukan pemilik)
    if (existingOrder.userId !== req.user.id) {
      deleteLocalFile(newUploadedFilePath);
      return res.status(403).json({
        success: false,
        message: 'Akses ditolak. Anda tidak memiliki izin untuk mengubah order milik pengguna lain.',
      });
    }

    const {
      contractorName,
      picEmail,
      materialName,
      quantity,
      fleetType,
      totalPrice,
      status,
      notes,
      categoryId,
    } = req.body;

    const updateData = {};
    if (contractorName !== undefined) updateData.contractorName = contractorName.trim();
    if (picEmail !== undefined) updateData.picEmail = picEmail.trim();
    if (materialName !== undefined) updateData.materialName = materialName.trim();
    if (quantity !== undefined) updateData.quantity = Number(quantity);
    if (fleetType !== undefined) updateData.fleetType = fleetType.trim();
    if (totalPrice !== undefined) updateData.totalPrice = Number(totalPrice);
    if (status !== undefined) updateData.status = status.trim();
    if (notes !== undefined) updateData.notes = notes.trim();
    if (categoryId !== undefined) updateData.categoryId = Number(categoryId);
    if (newUploadedFilePath) updateData.image = newUploadedFilePath;

    const updatedOrder = await prisma.supplyOrder.update({
      where: { id },
      data: updateData,
      include: {
        category: { select: { id: true, name: true } },
        user: { select: { id: true, name: true, email: true } },
      },
    });

    // Cleanup: hapus gambar lama jika user mengunggah gambar baru
    if (newUploadedFilePath && existingOrder.image) {
      deleteLocalFile(existingOrder.image);
    }

    return res.status(200).json({
      success: true,
      message: 'Order supply berhasil diperbarui.',
      data: updatedOrder,
    });
  } catch (error) {
    // Cleanup: hapus file baru jika update DB gagal
    deleteLocalFile(newUploadedFilePath);
    return next(error);
  }
};

const deleteOrder = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: 'ID order harus berupa angka yang valid.',
      });
    }

    const existingOrder = await prisma.supplyOrder.findUnique({ where: { id } });
    if (!existingOrder) {
      return res.status(404).json({
        success: false,
        message: `Order supply dengan ID ${id} tidak ditemukan.`,
      });
    }

    // Cek Ownership (403 Forbidden jika bukan pemilik)
    if (existingOrder.userId !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Akses ditolak. Anda tidak memiliki izin untuk menghapus order milik pengguna lain.',
      });
    }

    await prisma.supplyOrder.delete({ where: { id } });

    // Cleanup: hapus gambar order yang dihapus
    if (existingOrder.image) {
      deleteLocalFile(existingOrder.image);
    }

    return res.status(204).send();
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  getAllOrders,
  getOrderById,
  createOrder,
  updateOrder,
  deleteOrder,
};