const mongoose = require ("mongoose")

//Define the data base for docondoor
const New_user = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        
    },
    email:{
        type:String,
        required:true,
        unique:true,
    },
    age:{
      type:Number,
      require:true
    },
    city:{
      type:String,
      require:true
    },
    password:{
        type:String,
        
    },
     isVerified: { type: Boolean, default: false },



})

const User = mongoose.models.User || mongoose.model("User", New_user);
module.exports = User;
