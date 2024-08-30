const mongoose = require("mongoose");

const placementSchema = new mongoose.Schema({
  college_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "College",
    required: true,
  },
  course_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Course",
    required: true,
  },
  year: { type: Number, required: true },
  total_students: { type: Number, required: true },
  students_placed: { type: Number, required: true },
  highest_package: { type: Number, required: true },
  average_package: { type: Number, required: true },
  top_recruiters: [{ type: String }],
});

module.exports = mongoose.model("Placement", placementSchema);


