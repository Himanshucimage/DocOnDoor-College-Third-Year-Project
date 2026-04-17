const { sendContactMessage: sendMail } = require('../Utils/mailer');

exports.sendContactMessage = async (req, res) => {
  const { name, email, message } = req.body;
  try {
    await sendMail(name, email, message);
    res.status(200).json({ message: 'Message sent successfully!' });
  } catch (error) {
    console.error('Contact message failed:', error);
    res.status(500).json({ error: 'Failed to send message', details: error.message });
  }
};


