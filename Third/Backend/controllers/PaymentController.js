const { createRazorpayInstance } = require('../Config/razorpay/razorpay.config');
const crypto = require('crypto');
const userData = require('../Model/userdata');
const {sendBill}= require('../Utils/mailer.js');

const Payment = require('../Model/paymentModel');
require("dotenv").config();

// Fix: Call the function to create instance
const razorpayInstance = createRazorpayInstance();

exports.createOrder = async (req, res) => {
  try {
    // e.g., you can set price by service type
    const { service } = req.body;
    let amount = 0;

    switch (service) {
      case "Blood Test":
        amount = 500;
        break;
      case "X-Ray":
        amount = 700;
        break;
      case "ECG (Electrocardiogram)":
        amount = 800;
        break;
      default:
        amount = 1000; // fallback
    }

    const options = {
      amount: amount * 100, // Razorpay expects amount in paise
      currency: "INR",
      receipt: `receipt_${Date.now()}`,
    };

    const order = await razorpayInstance.orders.create(options);

    return res.status(200).json({
      success: true,
      order,
    });
  } catch (error) {
    console.error("Error creating order:", error);
    res.status(500).json({ success: false, message: "Order creation failed" });
  }
};

exports.verifyPayment = async (req, res) => {
    try {
        const { order_id, payment_id, signature } = req.body;
        const secret = process.env.RAZORPAY_KEY_SECRET;
        
        const hmac = crypto.createHmac("sha256", secret);
        hmac.update(order_id + "|" + payment_id);
        const generatedSignature = hmac.digest("hex");
        
       if (generatedSignature === signature) {
    try {
        const data = req.body;
        const formData = new userData(data);
        const response = await formData.save();

        const paymentData = new Payment({
            userId: response._id,
            amount: 1000,
            status: 'completed',
        });
        await paymentData.save();
        
        console.log('Form data is saved');
        await sendBill(to=data.authemail,amount=1000,name=data.name,doctor=data.doctor,service=data.service,createdAt=data.createdAt,phoneNo=data.phoneNo,city=data.city );

        
        return res.status(200).json({
            success: true,
            message: "Payment verified successfully",
            response
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ 
            success: false,
            error: 'Internal Server Error', 
            details: error 
        });
    }
}
        
        return res.status(400).json({
            success: false,
            message: "Payment verification failed"
        });
    } catch (error) {
        console.log("Verification error:", error);
        return res.status(500).json({
            success: false,
            message: "Verification failed",
            error: error.message
        });
    }
};