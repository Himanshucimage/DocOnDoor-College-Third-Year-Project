const userData = require('../Model/userdata');

exports.saveFormData = async (req, res) => {
  try {
    const data = req.body;
    const formData = new userData(data);
    const response = await formData.save();
    console.log('Form data is saved');
    res.status(200).json(response);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal Server Error', details: error });
  }
};

exports.getUserData = async (req, res) => {
  try {
    const { email } = req.query;
    const userdata = await userData.find({ authemail: email });
    if (!userdata || userdata.length === 0) {
      return res.json({ message: 'No history found' });
    }
    res.status(200).json(userdata);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal Server Error', details: error });
  }
};

exports.markBookingComplete = async (req, res) => {
  const { phoneNo } = req.body;
  try {
    const result = await userData.updateOne(
      { phoneNo: phoneNo },
      { $set: { iscompleted: true } }
    );
    res.status(200).json({ message: 'Booking marked as completed', result });
  } catch (error) {
    console.error('Update failed:', error);
    res.status(500).json({ message: 'Server error', error });
  }
};
