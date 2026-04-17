
const mongoose = require("mongoose"); // ✅ Correct way to import mongoose
const newDoctor= new mongoose.Schema({
    Name:{
        type:String,
        required:true,

    },
    City:{
        type:String,
        required:true,
    },
    Department:{
        type:String,
        required:true,
    },
    Education:{
        type:String,
        required:true,

    },
    email:{
        type:String,
        required:true,
    },
    Gender:{
        type:String,
        enum: ["Male", "Female"], 
        required: true, 
    },
    Phoneno:{
        type:String,
        required:true

    },
    isActive:{
        type:Boolean,
        default:false
    },
    isVerified:{
        type:Boolean,
        default:false
    },
    Password:{
        type:String,
        required:true
    }

})

const Doctor = mongoose.model("Doctor",newDoctor);
module.exports = Doctor;