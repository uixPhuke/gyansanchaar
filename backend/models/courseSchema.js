const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema({
  college_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "College",
    required: true,
  },
  course_name: { type: String, required: true },
  degree_type: { type: String, required: true }, // e.g., Undergraduate, Postgraduate
  duration: { type: String }, // e.g., 3 years, 4 years
  mode: { type: String }, // e.g., full-time, part-time, online
  specializations: [{ type: String }],
  eligibility_criteria: { type: String },
  course_structure: { type: String },
  average_fees: { type: Number },
  exam_accepted: [{ type: String }], // e.g., JEE, CAT
  intake: { type: Number },
  placement_info: { type: String }, // Specific placement info for the course
  faculty_details: { type: String },
  course_description: { type: String },
});

module.exports = mongoose.model("Course", courseSchema);


