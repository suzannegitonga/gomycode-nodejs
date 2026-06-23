const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'YOUR_EMAIL@gmail.com', // REPLACE BEFORE PUSHING
    pass: 'YOUR_APP_PASSWORD'     // REPLACE BEFORE PUSHING
  }
});

const mailOptions = {
  from: 'YOUR_EMAIL@gmail.com',
  to: 'YOUR_EMAIL@gmail.com',
  subject: 'Node.js Test Email',
  text: 'Hello from Node.js!'
};

transporter.sendMail(mailOptions, (error, info) => {
  if (error) console.log('Error:', error);
  else console.log('Email sent:', info.response);
});