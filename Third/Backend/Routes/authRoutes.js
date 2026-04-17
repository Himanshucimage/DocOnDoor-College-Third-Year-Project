const express = require('express');
const router = express.Router();
const {
  registerUser,
  loginUser,
  googleSignup,
  googleLogin,
  adminLogin,
  verifyEmail,
  exverification,
  adminApointment
} = require('../controllers/authController');

router.post('/newuser', registerUser);
router.post('/getuser', loginUser);
router.post('/gsignup', googleSignup);
router.post('/glogin', googleLogin);
router.post('/admin', adminLogin);
router.get('/verify-email/:token',verifyEmail);
router.post('/resend-verification',exverification);
router.get('/adapontment',adminApointment);


module.exports = router;
