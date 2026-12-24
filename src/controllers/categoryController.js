const prisma = require('../utils/prismaClient');
const { sendSuccess, sendError } = require('../utils/response');

// GET /api/categories — Ambil semua kategori beserta jumlah order di tiap kategori
const getAllCategories = async (req, res, next) => {
  try {
    const categories = await prisma.category.findMany({
      include: {
        _count: {
          select: { orders: true },
        },
      },
      orderBy: { id: 'asc' },
    });

    return sendSuccess(res, 200, 'Berhasil mengambil daftar kategori.', categories);
  } catch (error) {
    return next(error);
  }
};

// GET /api/categories/:id — Ambil 1 kategori beserta semua order di dalamnya
const getCategoryById = async (req, res, next) => {
  try {
    const category = await prisma.category.findUnique({
      where: { id: req.parsedId },
      include: {
        orders: true,
      },
    });

    if (!category) {
      return sendError(res, 404, `Kategori dengan ID ${req.parsedId} tidak ditemukan.`);
    }

    return sendSuccess(res, 200, 'Berhasil mengambil detail kategori.', category);
  } catch (error) {
    return next(error);
  }
};

// POST /api/categories — Tambah kategori baru
const createCategory = async (req, res, next) => {
  try {
    const { name, description } = req.body;

    const newCategory = await prisma.category.create({
      data: {
        name: name.trim(),
        description: description ? description.trim() : null,
      },
    });

    return sendSuccess(res, 201, 'Kategori berhasil ditambahkan.', newCategory);
  } catch (error) {
    return next(error);
  }
};

// PUT /api/categories/:id — Ubah kategori yang sudah ada
const updateCategory = async (req, res, next) => {
  try {
    const { name, description } = req.body;

    const updatedCategory = await prisma.category.update({
      where: { id: req.parsedId },
      data: {
        name: name.trim(),
        description: description !== undefined ? description.trim() : undefined,
      },
    });

    return sendSuccess(res, 200, 'Kategori berhasil diperbarui.', updatedCategory);
  } catch (error) {
    return next(error);
  }
};

// DELETE /api/categories/:id — Hapus kategori
const deleteCategory = async (req, res, next) => {
  try {
    await prisma.category.delete({
      where: { id: req.parsedId },
    });

    return res.status(204).send();
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
};