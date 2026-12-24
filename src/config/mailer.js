require('dotenv').config();
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.MAIL_HOST,
  port: Number(process.env.MAIL_PORT) || 2525,
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS,
  },
});

const sendWelcomeEmail = async (toEmail, userName) => {
  try {
    await transporter.sendMail({
      from: process.env.MAIL_FROM || 'BangunSupply <no-reply@bangunsupply.id>',
      to: toEmail,
      subject: 'Selamat Datang di BangunSupply!',
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6;">
          <h2>Halo, ${userName}!</h2>
          <p>Akun Anda di <strong>BangunSupply</strong> berhasil didaftarkan.</p>
          <p>Sekarang Anda dapat login untuk mengelola order supply material dan mengunggah dokumen pengiriman.</p>
          <br />
          <p>Salam,<br /><strong>Tim BangunSupply — PT Kreativa Inovasi</strong></p>
        </div>
      `,
    });
    console.log(`[MAILER] Welcome email berhasil dikirim ke ${toEmail}`);
  } catch (error) {
    // Jangan lempar error agar registrasi tetap sukses walau SMTP terganggu
    console.error(`[MAILER] Gagal mengirim welcome email ke ${toEmail}:`, error.message);
  }
};

module.exports = { transporter, sendWelcomeEmail };