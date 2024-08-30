const express = require("express");
const router = express.Router();
const admissionCtrl = require("../controllers/admissionCtrl");
const auth = require("../middleware/auth");
const authAdmin = require("../middleware/adminAuth");

router.post("/admissions",authAdmin, admissionCtrl.createAdmission);
router.get("/admissions",auth, admissionCtrl.getAdmissions);
router.get("/admissions/:id",auth, admissionCtrl.getAdmissionById);
router.put("/admissions/:id",authAdmin, admissionCtrl.updateAdmission);
router.delete("/admissions/:id",authAdmin, admissionCtrl.deleteAdmission);

module.exports = router;
