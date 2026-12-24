const { sendError } = require('../utils/response');

const VALID_FLEETS = [
  'Pick-up Bak',
  'Truk Engkel (CDE)',
  'Truk Double (CDD)',
  'Dump Truck',
];

const VALID_STATUSES = [
  'Menunggu PO',
  'Siap Muat',
  'Dalam Pengiriman',
  'Terkirim',
];

// Validasi parameter :id di URL harus berupa angka positif
const validateIdParam = (req, res, next) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return sendError(res, 400, 'Parameter ID tidak valid. ID harus berupa angka bulat positif.');
  }
  req.parsedId = id;
  return next();
};

// Validasi body untuk membuat/mengubah Category
const validateCategory = (req, res, next) => {
  const { name } = req.body;
  const errors = {};

  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    errors.name = 'Nama kategori wajib diisi (minimal 2 karakter).';
  }

  if (Object.keys(errors).length > 0) {
    return sendError(res, 400, 'Validasi kategori gagal.', errors);
  }

  return next();
};

// Validasi body untuk membuat/mengubah SupplyOrder (aturan sama dengan Week 1)
const validateSupplyOrder = (req, res, next) => {
  const {
    contractorName,
    picEmail,
    materialName,
    quantity,
    fleetType,
    totalPrice,
    status,
    categoryId,
  } = req.body;

  const errors = {};

  if (!contractorName || typeof contractorName !== 'string' || contractorName.trim().length < 3) {
    errors.contractorName = 'Nama kontraktor atau proyek wajib diisi (minimal 3 karakter).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!picEmail || typeof picEmail !== 'string' || !emailPattern.test(picEmail.trim())) {
    errors.picEmail = 'Masukkan email PIC proyek yang valid.';
  }

  if (!materialName || typeof materialName !== 'string' || materialName.trim().length < 3) {
    errors.materialName = 'Nama material & spesifikasi wajib diisi (minimal 3 karakter).';
  }

  const qtyNum = Number(quantity);
  if (quantity === undefined || quantity === '' || !Number.isInteger(qtyNum) || qtyNum < 1) {
    errors.quantity = 'Jumlah material harus berupa angka bulat minimal 1.';
  }

  if (!fleetType || !VALID_FLEETS.includes(fleetType)) {
    errors.fleetType = `Armada pengiriman tidak valid. Pilihan: ${VALID_FLEETS.join(', ')}.`;
  }

  const priceNum = Number(totalPrice);
  if (totalPrice === undefined || totalPrice === '' || Number.isNaN(priceNum) || priceNum < 50000) {
    errors.totalPrice = 'Total nilai supply minimal Rp 50.000.';
  }

  if (status && !VALID_STATUSES.includes(status)) {
    errors.status = `Status supply tidak valid. Pilihan: ${VALID_STATUSES.join(', ')}.`;
  }

  const catIdNum = Number(categoryId);
  if (categoryId === undefined || categoryId === '' || !Number.isInteger(catIdNum) || catIdNum <= 0) {
    errors.categoryId = 'categoryId wajib diisi dengan ID kategori yang valid (angka).';
  }

  if (Object.keys(errors).length > 0) {
    return sendError(res, 400, 'Validasi data order supply gagal.', errors);
  }

  return next();
};

module.exports = {
  validateIdParam,
  validateCategory,
  validateSupplyOrder,
};