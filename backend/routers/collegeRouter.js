const express = require("express");
const router = express.Router();
const collegeCtrl = require("../controllers/collegeCtrl");
const auth = require('../middleware/auth')
const authAdmin = require("../middleware/adminAuth");

// Routes
router.post("/",authAdmin, collegeCtrl.createCollege);
router.get("/", auth,collegeCtrl.getColleges);
router.get("/:id",authAdmin, collegeCtrl.getCollegeById);
router.put("/:id",authAdmin, collegeCtrl.updateCollege);
router.delete("/:id",authAdmin, collegeCtrl.deleteCollege);

module.exports = router;
