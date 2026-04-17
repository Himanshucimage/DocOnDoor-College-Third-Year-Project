const razorpay = require('razorpay');

const crypto = require('crypto');


const dotenv = require('dotenv');
dotenv.config(); // ✅ load .env automatically from project root

// console.log("Razorpay Key ID:", process.env.RAZORPAY_KEY_ID);

exports.createRazorpayInstance =()=>{
    return new razorpay({
        key_id:process.env.RAZORPAY_KEY_ID,
    key_secret:process.env.RAZORPAY_KEY_SECRET,
    })
}
// const razorpayInstace = new razorpay({
//     key_id:process.env.RAZORPAY_KEY_ID,
//     key_secret:process.env.RAZORPAY_KEY_SECRET,

// })