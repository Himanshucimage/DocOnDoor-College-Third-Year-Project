const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
    userId: {type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true},
    amount: {type: Number, required: true},
    status: {type: String, enum: ['pending', 'completed', 'failed'], default: 'pending'},


},{timestamps:true})


const Payment = mongoose.models.Payment || mongoose.model('Payment', paymentSchema);

module.exports = Payment;