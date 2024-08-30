const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema({
  college_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "College",
    required: true,
  },
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  rating: { type: Number, required: true }, // e.g., 1-5 stars
  review_text: { type: String, required: true },
  date_posted: { type: Date, default: Date.now },
  helpfulness_count: { type: Number, default: 0 },
});

module.exports= mongoose.model("Review", reviewSchema);


