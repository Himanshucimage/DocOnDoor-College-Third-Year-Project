const express = require('express');
const router = express.Router();

const {bargraph,bargraphByDay,getCityCounts,getServiceCountByMonth,getServiceTreemapData,countDistinctUsers } = require('../controllers/adminDashbord');
const {all,deleteUserByEmail,getUserBookings }= require("../controllers/alluserRoute")

router.get('/bargraph', bargraph);
router.get('/bargraphByDay', bargraphByDay);
router.get('/citycounts', getCityCounts);
router.get('/servicecounts', getServiceCountByMonth);
router.get('/servicetreemap', getServiceTreemapData);
router.get('/countdistinctUsers', countDistinctUsers);
router.get('/all', all);
router.delete('/delete/:email', deleteUserByEmail);
router.get('/bookings/:email', getUserBookings);



module.exports = router;
