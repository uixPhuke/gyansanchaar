const express = require("express");
const router = express.Router();
const facilityCtrl = require("../controllers/facilityCtrl");
const auth = require('../middleware/auth')
const adminAuth=require('../middleware/adminAuth')

router.post("/facilities",adminAuth, facilityCtrl.createFacility);
router.get("/facilities",auth, facilityCtrl.getFacilities);
router.get("/facilities/:id",auth, facilityCtrl.getFacilityById);
router.put("/facilities/:id",adminAuth, facilityCtrl.updateFacility);
router.delete("/facilities/:id",adminAuth, facilityCtrl.deleteFacility);

module.exports = router;
