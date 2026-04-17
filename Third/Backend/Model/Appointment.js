// models/Appointment.js
const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema({
  name: String,
  phoneNo: String,
  createdAt: String,
  service: String,
  city: String, 
  doctor: String,
  landmark: String,
  address: String,
  pincode: String,
  latitude: Number,
  longitude: Number,
  userEmail: {
    type: String,
    required: true
  },
  iscompleted: {
    type: Boolean,
    default: false
  }
}, { timestamps: true });

module.exports = mongoose.model("Appointment", appointmentSchema);
