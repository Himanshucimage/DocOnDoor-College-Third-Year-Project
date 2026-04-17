const User = require('../Model/dataBaseModel');
const Booking = require("../Model/userdata")
 
// GET all users
exports.all = async (req, res) => {
  try {
    const users = await User.find().select('-password'); // Exclude passwords
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

exports.deleteUserByEmail = async (req, res) => {
  try {
    const result = await User.findOneAndDelete({ email: req.params.email });
    if (!result) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};


exports.getUserBookings = async (req, res) => {
  try {
    const email = req.params.email;
    const bookings = await Booking.find({ authemail: email });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching bookings', error: err });
  }
};
