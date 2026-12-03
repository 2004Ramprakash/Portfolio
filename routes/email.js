const express = require('express');
const nodemailer = require('nodemailer');
const router = express.Router();
require('dotenv').config();
console.log("ENV CHECK:", process.env.EMAIL_USER, process.env.EMAIL_PASS);
router.get('/', (req, res) => {
  res.send("This is the send-email endpoint. Use POST to send emails.");
});
router.post('/', async (req, res) => {
  console.log("Request body:", req.body); // <-- check what is received

  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    console.log("Missing fields:", { name, email, message });
    return res.status(400).json({ message: 'All fields are required!' });
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });
  const mailOptions = {
  from: process.env.EMAIL_USER,
  to: process.env.EMAIL_USER,
  subject: `Contact Form Message from ${name} (${email})`,
  text: message
};

  try {
    let info = await transporter.sendMail(mailOptions);
    console.log("Email sent successfully:", info.response);
    res.json({ message: 'Email sent successfully!' });
  } catch (err) {
    console.error("Error sending email:", err);
    res.status(500).json({ message: 'Failed to send email' });
  }
});
module.exports = router;
