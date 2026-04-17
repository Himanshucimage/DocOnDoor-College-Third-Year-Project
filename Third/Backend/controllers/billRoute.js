const Appointment = require('../Model/userdata');
const sendMail = require("../Utils/mailer")

exports. generatebill = async (req, res) => {
  try {
    const { phoneNo } = req.body;

    const appointment = await Appointment.findOne({ phoneNo }); // ✅ search by phoneNo

    if (!appointment) {
      return res.status(404).json({ error: 'Appointment not found' });
    }

    // ✅ Generate HTML bill
   const billHtml = `
  <div style="max-width: 600px; margin: auto; padding: 30px; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background: #f9f9f9; border-radius: 8px; box-shadow: 0 0 10px rgba(0,0,0,0.1);">
    <div style="background-color: #2d3748; padding: 20px; border-radius: 8px 8px 0 0; color: white; text-align: center;">
      <h1 style="margin: 0;">DocOnDoor</h1>
      <p style="margin: 0;">Your Health, At Your Doorstep</p>
    </div>

    <div style="padding: 20px; background-color: white;">
      <h2 style="color: #2d3748; text-align: center;">Appointment Bill</h2>
      <hr style="margin: 20px 0;" />

      <table style="width: 100%; font-size: 16px; line-height: 1.6;">
        <tr>
          <td><strong>Patient Name:</strong></td>
          <td>${appointment.name}</td>
        </tr>
        <tr>
          <td><strong>Doctor:</strong></td>
          <td>${appointment.doctor}</td>
        </tr>
        <tr>
          <td><strong>Service:</strong></td>
          <td>${appointment.service}</td>
        </tr>
        <tr>
          <td><strong>Date:</strong></td>
          <td>${new Date(appointment.createdAt).toLocaleDateString()}</td>
        </tr>
        <tr>
          <td><strong>Phone:</strong></td>
          <td>${appointment.phoneNo}</td>
        </tr>
        <tr>
          <td><strong>City:</strong></td>
          <td>${appointment.city}</td>
        </tr>
        <tr>
          <td><strong>Status:</strong></td>
          <td style="color: green;"><strong>Completed</strong></td>
        </tr>
        <tr>
          <td><strong>Total:</strong></td>
          <td><strong style="color: #e53e3e;">₹499</strong></td>
        </tr>
      </table>

      <hr style="margin: 20px 0;" />

      <p style="text-align: center; font-size: 14px; color: #666;">
        Thank you for choosing <strong>DocOnDoor</strong>. We hope to serve you again.
      </p>
    </div>

    <div style="background-color: #edf2f7; padding: 10px; text-align: center; border-radius: 0 0 8px 8px; font-size: 12px; color: #999;">
      This is an auto-generated bill. For queries, contact support@docondoor.com
    </div>
  </div>
`;


    // ✅ Send Email using util
    await sendMail(
      appointment.authemail || 'backup@example.com',
      'Your DocOnDoor Bill',
      billHtml
    );

    res.status(200).json({ billHtml });
  } catch (error) {
    console.error('Error generating bill:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};


