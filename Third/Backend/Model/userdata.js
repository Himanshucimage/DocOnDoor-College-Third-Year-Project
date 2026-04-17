const mongoose = require("mongoose")

//deffikng the data data basaee form 
const User_data = new mongoose.Schema({

    name: {
        type: String,
        required: true,


    },
    phoneNo: {
        type: String,
        required: true,
      


    },
    createdAt: {
        type: Date,
        required: true
        // default: Date.now,  // This will store the current date and time automatically
    },
    service: {
        type: String,
        required: true,
    },
    city: {
        type: String,
        enum: ['Mumbai',
            'Delhi',
            'Bangalore',
            'Kolkata',
            'Chennai',
            'Hyderabad',
            'Ahmedabad',
            'Pune',
            'Surat',
            'Jaipur',
            'Lucknow',
            'Kanpur',
            'Nagpur',
            'Indore',
            'Thane',
            'Bhopal',
            'Visakhapatnam',
            'Vadodara',
            'Ludhiana',
            'Agra',
             "Patna",
        ],
        required: true
    },
    doctor: {
        type: String,
        required: true
    },
    landmark: {
        type: String,
        required: true,

    },
    address: {
        type: String,
        required: true,
    },
    pincode: {
        type: Number,
        required: true
    },
    authemail: {
        type: String,
        required: true

    },

    latitude: {
        type: Number,
       
    },

    longitude: {
        type: Number,
        
    },
    iscompleted: {
        type: String,
        required: true
    }




})

const userData = mongoose.model("userData", User_data);
module.exports = userData;