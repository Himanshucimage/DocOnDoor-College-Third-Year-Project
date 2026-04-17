const Doctor = require("../Model/doctor")
const allData = require('../Model/userdata')
const jwt = require('jsonwebtoken');


const jwtSign = (user) => {
  return jwt.sign(
    { id: user._id, email: user.email, name: user.name },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
};




exports.doctorLogin = async (req, res) => {
  try {
    const { email, Password } = req.body;
    const verify = await Doctor.findOne({ email })
    
    if (!verify) { return res.status(404).json({ message: "The doctor is not found" }); }
    const token = jwtSign(verify);
    
    if(verify.Password!=Password){return res.status(401).json({message:"Password is inncorect"})}
    if(verify.isVerified===false){return res.status(400).json({message:"Email is not Verified"})}
    const updateStatus = await Doctor.findOneAndUpdate(
      { email: verify.email },
      { $set:{isActive: true }},
      { new: true }
      
    )

    res.status(200).json({ message: "Login sucess", token, email, name: verify.Name })

  }
  catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error', error });
  }
}

// controllers/doctorController.js
exports.makeActive = async (req, res) => {
  try {
    const { email, isActive } = req.body;
    

    if (!email || typeof email !== 'string') {
      return res.status(400).json({ message: "Invalid email" });
    }

    if (typeof isActive !== 'boolean') {
      return res.status(400).json({ message: "Invalid isActive value" });
    }

    const updatedDoctor = await Doctor.findOne({ email });
     
   
    if (!updatedDoctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    updatedDoctor.isActive = isActive;
    await updatedDoctor.save();

    res.json({
      message: `Doctor status updated to ${updatedDoctor.isActive}`,
      doctor: updatedDoctor
    });

  } catch (error) {
    console.error("Error updating doctor:", error);
    res.status(500).json({ message: "Server error", error });
  }
};


exports.eachDoctorAppointment = async (req, res) => {
  try {
    const { name } = req.body;

    const findDoctor = await allData.find({ doctor: name })
    if (findDoctor.length === 0) {
      return res.status(404).json({ message: "Doctor not found in data base" })
    }
    res.status(200).json({ message: "all data belonging to the doctor Apointment is being send ", findDoctor })

  }
  catch (error) {
    console.error("Error finding data related to  doctor Appointment:", error);
    res.status(500).json({ message: "Server error", error });

  }
}

exports.conformAppointment = async (req, res) => {
  try {
    const { message, _id } = req.body;
    const data = await allData.findById(_id)
    if (!data) { return res.status(404).json({ message: "Appintment data not found" }) }
    data.iscompleted = message
    await data.save()
    res.status(200).json({ message: "Appointment updated successfully", data });

  } catch (error) {
    console.error("Not able to conform appointment:", error);
    res.status(500).json({ message: "Server error", error });


  }
}


exports.getAllActivedoctor = async(req,res)=>{
  try{
      const data = await Doctor.find({isActive: true })
      res.json(data);
  }
  catch(error){
    console.error("Error fetching active doctors:", err);
        res.status(500).json({ message: "Server error" });

  }
}

exports.CountOfDoctors = async (req,res)=>{
  try{
      const totalDoctor = await Doctor.countDocuments();
      const activeDoctor =await Doctor.countDocuments({ isActive: true });
      res.status(200).json({totalDoctor,activeDoctor});
  }catch(error){
      console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });

  }
}