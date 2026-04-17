const Doctor = require('../Model/doctor');
const jwt = require("jsonwebtoken");
const nodemailer = require("nodemailer");

exports.newDoctor = async (req, res) => {
  try {
    const { Name, email, age, City, Password, Department, Education, Gender, Phoneno } = req.body;

    const existingDoctor = await Doctor.findOne({ email });
    if (existingDoctor)
      return res.status(400).json({ msg: "Doctor already exists in database" });
   


    const newDoc = await Doctor.create({
      Name,
      email,
      age,
      City,
      Password,
      Department,
      Education,
      Gender,
      Phoneno
    });

    const emailToken = jwt.sign(
      { userId: newDoc._id },
      process.env.EMAIL_SECRET,
      { expiresIn: "1d" }
    );

    const verifyURL = `http://localhost:3000/verify-Doctor/${emailToken}`;

    const transporter = nodemailer.createTransport({
      service: "Gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: `"DocOnDoor" <${process.env.EMAIL_USER}>`,
      to: newDoc.email,
      subject: "Verify your Email - DocOnDoor",
      html: `
                <h2>Welcome, ${newDoc.Name}</h2>
                <p>Please verify your email to activate your DocOnDoor account.</p>
                <a href="${verifyURL}" target="_blank">Click here to verify</a>
                <p>This link expires in 24 hours.</p>
            `
    });

    res.status(201).json({ msg: "User registered. Please check your email to verify your account." });

  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};


exports.verifyEmail = async (req, res) => {
  try {
    const token = req.params.token;

    const decoded = jwt.verify(token, process.env.EMAIL_SECRET);
    const user = await Doctor.findById(decoded.userId);
    if (!user) return res.status(404).json({ msg: "User not found" });


    if (user.isVerified) {
      return res.redirect("https://proj-admin.vercel.app/");
    }

    user.isVerified = true;
    await user.save();

    res.redirect("https://proj-admin.vercel.app/");

  } catch (err) {
    console.error(err);
    res.redirect("https://proj-admin.vercel.app/verification-failed");
  }
};

exports.adminDoctor = async (req, res) => {
  try {
    const data = await Doctor.find();
    res.status(200).json({ message: "data of all doctors send sucessfully", data })
  } catch (error) {
    res.status(500).json({ message: "internal serve error", error })
  }


}


exports.exverification = async (req, res) => {
  try {
    const { email } = req.body;

    // 1. Find existing doctor
    const existingUser = await Doctor.findOne({ email });
    if (!existingUser) {
      return res.status(400).json({ msg: "User not found in the database." });
    }

    // 2. Generate JWT token
    const emailToken = jwt.sign(
      { userId: existingUser._id },
      process.env.EMAIL_SECRET,
      { expiresIn: "1d" }
    );

    // 3. Verification link
    const verifyURL = `http://localhost:3000/verify-Doctor/${emailToken}`;

    // 4. Setup transporter
    const transporter = nodemailer.createTransport({
      service: "Gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // 5. Send email
    await transporter.sendMail({
      from: `"DocOnDoor" <${process.env.EMAIL_USER}>`,
      to: existingUser.email,
      subject: "Verify your Email - DocOnDoor",
      html: `
        <h2>Hello Dr. ${existingUser.Name},</h2>
        <p>Please verify your email to activate your DocOnDoor account.</p>
        <a href="${verifyURL}" target="_blank">Click here to verify</a>
        <p>This link expires in 24 hours.</p>
      `
    });

    res.status(200).json({ msg: "Verification email sent. Please check your inbox." });

  } catch (err) {
    console.error("Email verification error:", err.message);
    res.status(500).json({ msg: "Server error while sending verification email." });
  }
};

exports.deleteDoctor = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) return res.status(400).json({ msg: "Email is required" });

    const deletedDoctor = await Doctor.findOneAndDelete({ email });

    if (!deletedDoctor) {
      return res.status(404).json({ msg: "Doctor not found with this email" });
    }

    res.status(200).json({ msg: "Doctor deleted successfully", deletedDoctor });

  } catch (error) {
    console.error("Error deleting doctor:", error.message);
    res.status(500).json({ msg: "Server error" });
  }
};
