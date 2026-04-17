const Emergency = require('../Model/Emer');
const { sendEmergencyAlert } = require('../Utils/mailer');

exports.submitEmergencyRequest = async (req, res) => {
  const { name, phone, location, symptoms, urgency, message } = req.body;

  try {
    // Save to DB
    const newRequest = new Emergency({
      name,
      phone,
      location,
      symptoms,
      urgency,
      message,
    });

    await newRequest.save();

    // Send alert email
    await sendEmergencyAlert({ name, phone, location, symptoms, urgency, message });

    res.status(200).json({ message: 'Emergency request submitted successfully!' });
  } catch (error) {
    console.error('Emergency request failed:', error);
    res.status(500).json({ error: 'Failed to submit request', details: error.message });
  }
};
