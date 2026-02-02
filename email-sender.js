// Import the Nodemailer library
const nodemailer = require('nodemailer');

// Create a transporter object
const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false, // use false for STARTTLS; true for SSL on port 465
  auth: {
    user: 'faroukelgharbi2700@gmail.com',
    pass: 'usvs aakn uacp rxsa',
  }
});

// Configure the mailoptions object
const mailOptions = {
  from: 'faroukelgharbi2700@gmail.com',
  to: 'mzaouchi@gmail.com',
  subject: 'salutaion',
  text: 'yanarar'
};

// Send the email
transporter.sendMail(mailOptions, function(error, info){
  if (error) {
    console.log('Error:', error);
  } else {
    console.log('Email sent: ', info.response);
  }
});
