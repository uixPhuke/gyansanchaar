const Review = require("../models/reviewSchema");

const reviewCtrl = {
    // Create a new review
createReview: async (req, res) => {
  try {
    const review = new Review(req.body);
    await review.save();
    res.status(201).json(review);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
},

// Get all reviews
getReviews: async (req, res) => {
  try {
    const reviews = await Review.find()
      .populate("college_id")
      .populate("user_id");
    res.status(200).json(reviews);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
},

// Get a single review by ID
getReviewById: async (req, res) => {
  try {
    const review = await Review.findById(req.params.id)
      .populate("college_id")
      .populate("user_id");
    if (!review) return res.status(404).json({ msg: "Review not found" });
    res.status(200).json(review);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
},

// Update a review by ID
updateReview: async (req, res) => {
  try {
    const review = await Review.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!review) return res.status(404).json({ msg: "Review not found" });
    res.status(200).json(review);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
},

// Delete a review by ID
deleteReview: async (req, res) => {
  try {
    const review = await Review.findByIdAndDelete(req.params.id);
    if (!review) return res.status(404).json({ msg: "Review not found" });
    res.status(200).json({ msg: "Review deleted successfully" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
}

}

module.exports=reviewCtrl
