const mongoose = require("mongoose");

const collegeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, required: true }, // e.g., public, private, deemed
  affiliation: { type: String },
  address: { type: String, required: true },
  latitude: { type: Number },
  longitude: { type: Number },
  contact_number: { type: String },
  email: { type: String },
  website: { type: String },
  established_year: { type: Number },
  accreditation: { type: String }, // e.g., NAAC grade, NBA accreditation
  description: { type: String },
  facilities: [{ type: String }], // e.g., library, sports complex, hostel
  ranking: { type: Number },
  placement_statistics: { type: String }, // General placement info
  admission_criteria: { type: String },
  average_fees: { type: Number },
  photos: [{ type: String }], // Array of URLs
  reviews_count: { type: Number, default: 0 },
  average_rating: { type: Number, default: 0 },
});

module.exports = mongoose.model("College", collegeSchema);
