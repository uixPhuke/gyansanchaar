const mongoose = require("mongoose");

const facilitySchema = new mongoose.Schema({
  college_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "College",
    required: true,
  },
  facility_name: { type: String, required: true },
  facility_description: { type: String },
  availability_status: { type: String }, // e.g., "All students", "Specific groups"
});

module.exports = mongoose.model("Facility", facilitySchema);

