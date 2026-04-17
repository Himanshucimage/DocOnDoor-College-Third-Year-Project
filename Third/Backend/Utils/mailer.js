const nodemailer = require('nodemailer');

// Create transporter once at the top
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const sendWelcomeEmail = async (to, name) => {
  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to,
      subject: 'Welcome to Our Site DocOnDoor',
      html: `
        <h2>Hello ${name}, <br>
        <p>This site is made by <strong>Himanshu Kumar</strong></p></h2>
        <p>Thank you for registering!</p>
        <img src="https://merriam-webster.com/assets/mw/images/article/art-wap-landing-mp-lg/alt-5ae892611bf1a-5168-1472832016f2509f3889266323039a33@1x.jpg" alt="DocOnDoor Image"/>
      `,
    });
    console.log('Welcome email sent!');
  } catch (err) {
    console.error('Error sending welcome email:', err);
    throw err;
  }
};

const sendContactMessage = async (name, email, message) => {
  try {
    await transporter.sendMail({
      from: `"${name}" <${email}>`,
      to: process.env.HK,
      subject: 'New message from the DocOnDoor Contact us page',
      text: message,
    });
    console.log('Contact message sent!');
  } catch (err) {
    console.error('Error sending contact message:', err);
    throw err;
  }
};

const sendEmergencyAlert = async ({ name, phone, location, symptoms, urgency, message }) => {
  try {
    await transporter.sendMail({
      from: `"${name}" <${process.env.EMAIL_USER}>`,
      to: process.env.HK,
      subject: `🚨 Emergency Request - ${urgency}`,
      text: `
EMERGENCY ALERT!

Name: ${name}
Phone: ${phone}
Location: ${location}
Symptoms: ${symptoms}
Urgency Level: ${urgency}
Additional Message: ${message}

Please respond immediately.
      `,
    });
    console.log('Emergency alert email sent!');
  } catch (err) {
    console.error('Error sending emergency alert:', err);
    throw err;
  }
};

const sendMail = async (to, subject, html) => {
  try {
    await transporter.sendMail({
      from: `"DocOnDoor" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html
    });
    console.log('Generic email sent!');
  } catch (err) {
    console.error('Error sending generic email:', err);
    throw err;
  }
};

const sendBill = async (data)=>{
  try {
   await transporter.sendMail({
      from: `"DocOnDoor" <${process.env.EMAIL_USER}>`,
      to,
      subject:"Your Bill At DocOnDoor Service",
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="UTF-8" />
          <title>DocOnDoor Bill</title>
        </head>
        <body style="font-family: Arial, sans-serif; background-color: #f4f6f8; padding: 20px;">
          
          <div style="max-width: 600px; margin: auto; background: #ffffff; padding: 20px; border-radius: 8px;">
            
            <h2 style="color: #2b7cff; text-align: center;">
              🏥 DocOnDoor – Service Bill
            </h2>

            <p>Hello <strong>${name}</strong>,</p>

            <p>
              Thank you for choosing <strong>DocOnDoor</strong>. Below are the details of your medical service:
            </p>

            <table width="100%" cellpadding="8" cellspacing="0" 
              style="border-collapse: collapse; margin-top: 15px;">
              
              <tr style="background-color: #f0f4ff;">
                <td><strong>Service</strong></td>
                <td>${service}</td>
              </tr>

              <tr>
                <td><strong>Doctor Assigned</strong></td>
                <td>${doctor}</td>
              </tr>

              <tr style="background-color: #f0f4ff;">
                <td><strong>Amount Paid</strong></td>
                <td>₹ ${amount}</td>
              </tr>

              <tr>
                <td><strong>Date</strong></td>
                <td>${new Date().toLocaleString()}</td>
              </tr>

              <tr style="background-color: #f0f4ff;">
                <td><strong>Phone Number</strong></td>
                <td>${phoneNo}</td>
              </tr>

              <tr>
                <td><strong>City</strong></td>
                <td>${city}</td>
              </tr>
            </table>

            <p style="margin-top: 20px;">
              If you have any questions, feel free to contact our support team.
            </p>

            <p>
              Stay healthy 💙 <br />
              <strong>Team DocOnDoor</strong>
            </p>

            <hr />

            <p style="font-size: 12px; color: #888; text-align: center;">
              This is a system-generated email. Please do not reply.
            </p>

          </div>
        </body>
        </html>
      `
    });

    
  } catch (e) {
    console.error('Error sending emergency alert:', err);
    throw err;
  }
}

module.exports = {
  sendWelcomeEmail,
  sendContactMessage,
  sendEmergencyAlert,
  sendMail,
  sendBill
};
