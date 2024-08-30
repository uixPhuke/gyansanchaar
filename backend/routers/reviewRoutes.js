const express = require("express");
const router = express.Router();
const reviewCtrl = require("../controllers/reviewCtrl");
const auth = require("../middleware/auth");
const adminAuth = require("../middleware/adminAuth");


router.post("/reviews",adminAuth, reviewCtrl.createReview);
router.get("/reviews",auth, reviewCtrl.getReviews);
router.get("/reviews/:id",auth, reviewCtrl.getReviewById);
router.put("/reviews/:id",adminAuth, reviewCtrl.updateReview);
router.delete("/reviews/:id", adminAuth,reviewCtrl.deleteReview);

module.exports = router;
