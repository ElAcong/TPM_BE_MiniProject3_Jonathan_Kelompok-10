const { sendError } = require('../utils/response');

// Middleware untuk alamat URL yang tidak terdaftar (404)
const notFoundHandler = (req, res) => {
  return sendError(res, 404, `Endpoint ${req.method} ${req.originalUrl} tidak ditemukan.`);
};

// Middleware Global Error Handler (wajib punya 4 parameter: err, req, res, next)
const errorHandler = (err, req, res, next) => {
  console.error('[ERROR]:', err);

  // 1. Error khusus dari Prisma (kode selalu diawali huruf 'P')
  if (err.code === 'P2002') {
    return sendError(res, 409, 'Data sudah ada (duplikat). Nilai tersebut harus unik.');
  }

  if (err.code === 'P2025') {
    return sendError(res, 404, 'Data tidak ditemukan di database.');
  }

  if (err.code === 'P2003') {
    return sendError(res, 400, 'Referensi data (relasi/categoryId) tidak valid atau tidak ditemukan.');
  }

  // 2. Error jika body JSON yang dikirim user formatnya rusak/typo
  if (err.type === 'entity.parse.failed') {
    return sendError(res, 400, 'Format JSON tidak valid. Periksa kembali body request Anda.');
  }

  // 3. Error custom yang kita lempar sendiri (jika punya statusCode)
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Terjadi kesalahan internal pada server.';

  return sendError(res, statusCode, message);
};

module.exports = {
  notFoundHandler,
  errorHandler,
};