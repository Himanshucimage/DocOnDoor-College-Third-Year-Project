const mongoose = require("mongoose");

const EmergencyRequestSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  phone: {
    type: String,
    required: true,
    trim: true,
  },
  location: {
    type: String,
    required: true,
  },
  symptoms: {
    type: String,
    required: true,
  },
  urgency: {
    type: String,
    enum: ["High", "Medium", "Low"],
    default: "High",
  },
  message: {
    type: String,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  }
});

module.exports = mongoose.model("EmergencyRequest", EmergencyRequestSchema);
