const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  name: String,
  doctor: String,
  authemail: String,
  phoneNo: String,
  city: String,
  service: String,
  iscompleted: {
    type: Boolean,
    default: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  }
});

module.exports = mongoose.model('Appointment', appointmentSchema);
