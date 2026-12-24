const multer = require('multer');
const upload = require('../config/multer');

const uploadSingleImage = (req, res, next) => {
  upload.single('image')(req, res, (err) => {
    if (err instanceof multer.MulterError) {
      if (err.code === 'LIMIT_FILE_SIZE') {
        return res.status(400).json({
          success: false,
          message: 'Ukuran gambar terlalu besar. Maksimal 2 MB.',
        });
      }
      return res.status(400).json({
        success: false,
        message: `Error upload file: ${err.message}`,
      });
    }

    if (err) {
      return res.status(400).json({
        success: false,
        message: err.message,
      });
    }

    return next();
  });
};

module.exports = { uploadSingleImage };