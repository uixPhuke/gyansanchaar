const express = require("express");
const router = express.Router();
const courseCtrl = require("../controllers/courseCtrl");
const authAdmin = require('../middleware/adminAuth')
const auth = require('../middleware/auth')


router.post("/courses",authAdmin, courseCtrl.createCourse);
router.get("/courses",auth, courseCtrl.getCourses);
router.get("/courses/:id",auth, courseCtrl.getCourseById);
router.put("/courses/:id",authAdmin, courseCtrl.updateCourse);
router.delete("/courses/:id",authAdmin, courseCtrl.deleteCourse);

module.exports = router;
