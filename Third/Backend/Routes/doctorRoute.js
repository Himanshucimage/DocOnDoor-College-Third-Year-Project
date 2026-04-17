const express = require('express');
const router = express.Router();
 

const {doctorLogin,makeActive,eachDoctorAppointment,conformAppointment,getAllActivedoctor,CountOfDoctors} = require("../controllers/doctor")

const {newDoctor,verifyEmail,adminDoctor,exverification,deleteDoctor} = require("../controllers/adminDoctor")

// console.log("exverification:", typeof exverification); // ✅ debug check
// console.log("controller:", controller);


router.post("/newDoctor",newDoctor);
router.get("/alldoctor",adminDoctor);
router.get("/verify-Doctor/:token", verifyEmail);
router.post('/reverify-Doctor',exverification);
router.post('/delDoctor',deleteDoctor);
router.post('/doctorLogin',doctorLogin);
router.post('/makeActive',makeActive);
router.post('/findAppointment',eachDoctorAppointment);
router.post('/conformAppointment',conformAppointment);
router.get('/activeDoctor',getAllActivedoctor);
router.get('/countOfDoctors',CountOfDoctors);

module.exports = router;