const mongoose = require("mongoose");

const admissionSchema = new mongoose.Schema({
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
  admission_type: { type: String }, // e.g., merit-based, entrance-based
  application_deadline: { type: Date },
  admission_start_date: { type: Date },
  admission_end_date: { type: Date },
  application_fee: { type: Number },
  required_documents: [{ type: String }],
  admission_process: { type: String },
});

module.exports = mongoose.model("Admission", admissionSchema);

