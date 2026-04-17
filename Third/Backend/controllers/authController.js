const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const model = require('../Model/dataBaseModel');
const userData = require('../Model/userdata');
const { sendWelcomeEmail:Welcomemail } = require('../Utils/mailer');
const { OAuth2Client } = require('google-auth-library');
const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);
const nodemailer = require('nodemailer');
require('dotenv').config();
const {utilitymail} = require("../Utils/mailer")


const jwtSign = (user) => {
  return jwt.sign(
    { id: user._id, email: user.email, name: user.name },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
};



exports.exverification = async (req, res) => {
  try {
    const { email } = req.body;
    const existingUser = await model.findOne({ email });
    if (!existingUser) {
      return res.status(400).json({ msg: "error occure User not found in a data base" })
    }
    const emailToken = jwt.sign(
      { userId: existingUser  ._id },
      process.env.EMAIL_SECRET,
      { expiresIn: "1d" }
    );




const verifyURL = `http://localhost:3000/verify-email/${emailToken}`;

    // 5. Send email via Nodemailer
    const transporter = nodemailer.createTransport({
      service: "Gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: `"DocOnDoor" <${process.env.EMAIL_USER}>`,
      to: existingUser.email,
      subject: "Verify your Email - DocOnDoor",
      html: `
        <h2>Welcome, ${existingUser.name}</h2>
        <p>Please verify your email to activate your DocOnDoor account.</p>
        <a href="${verifyURL}" target="_blank">Click here to verify</a>
        <p>This link expires in 24 hours ex111 ex 111.</p>
      `
    });

    res.status(201).json({ msg: "User registered. Please check your email to verify your account." });

  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
}








exports.registerUser = async (req, res) => {
  try {
    const { name, email, password, age, city } = req.body;

    // 1. Check if user already exists
    const existingUser = await model.findOne({ email });
    if (existingUser) return res.status(400).json({ msg: "Email already exists" });

    // 2. Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 3. Create user (inactive)
    const newUser = await model.create({
      name,
      email,
      password: hashedPassword,
      age,
      city,
      isVerified: false,
    });

    // 4. Create email verification token (JWT)
    const emailToken = jwt.sign(
      { userId: newUser._id },
      process.env.EMAIL_SECRET,
      { expiresIn: "1d" }
    );

     const verifyURL=`http://localhost:3000/verify-email/${emailToken}`
    // 5. Send email via Nodemailer
    const transporter = nodemailer.createTransport({
      service: "Gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: `"DocOnDoor" <${process.env.EMAIL_USER}>`,
      to: newUser.email,
      subject: "Verify your Email - DocOnDoor",
      html: `
        <h2>Welcome, ${newUser.name}</h2>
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
    const user = await model.findById(decoded.userId);

    if (!user) return res.status(404).json({ msg: "User not found" });

    if (user.isVerified) {
      return res.redirect("http://localhost:5173/");
    }

    user.isVerified = true;
    await user.save();
    
    await Welcomemail( user.email,user.name);
    res.redirect("http://localhost:5173/email-verified"); // Redirect to a success page on frontend
 

  } catch (err) {
    console.error(err);
    res.redirect("http://localhost:5173/verification-failed"); // Frontend error page
  }
};



exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await model.findOne({ email });
    if (!user || user.isVerified == false) {
      return res.status(404).json({ message: 'User not found or Not verified the email' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid password' });
    }

    const token = jwtSign(user); 
    const userhistory = await userData.findOne({ authemail: user.email });

    res.status(200).json({ message: 'Login Success', token, user, userhistory });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Internal server error', error: err });
  }
};

exports.googleSignup = async (req, res) => {
  const { token } = req.body;

  try {
    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();
    const { sub: googleId, email, name, picture } = payload;

    let user = await model.findOne({ email });

    if (!user) {
      user = await model.create({
        googleId,
        name,
        email,
        picture,
      });
    }

    const appToken = jwtSign(user);
    res.status(200).json({ token: appToken, user });
  } catch (err) {
    console.error('Google login error:', err);
    res.status(401).json({ message: 'Google login failed' });
  }
};

exports.googleLogin = async (req, res) => {
  try {
    const { token } = req.body;

    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();
    const email = payload.email;

    const user = await model.findOne({ email });

    if (user) {
      return res.json({ token: jwtSign(user), user, email: user.email });
    }

    res.status(404).json({ message: 'User not found' });
  } catch (error) {
    console.error('Google login error:', error);
    res.status(401).json({ message: 'Google login failed' });
  }
};

exports.adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log("Received email:", email); // ✅ debug check
    console.log("Received password:", password); // ✅ debug check


    if (email !== process.env.ADMIN_EMAIL || password !== process.env.ADMIN_PASSWORD) {
      return res.status(401).json({ message: 'Invalid admin credentials' });
    }

    const adminUser = {
      email,
      name: 'Admin',
      role: 'admin',
    };

    const token = jwtSign(adminUser);
    res.status(200).json({ message: 'Admin login successful', token, user: adminUser });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Internal server error', error: err });
  }
}


exports.adminApointment = async(req,res)=>{
  try{

  const data = await userData.find()
  res.status(200).json({message:"Data of apointment has been sent",data})
  }catch(err){
console.error(err);
    res.status(500).json({ message: 'Internal server error', error: err })
  }
}