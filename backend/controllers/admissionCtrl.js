const Admission = require("../models/admissionSchema");


const admissionCtrl = {
// Create a new admission entry
createAdmission: async (req, res) => {
  try {
    const admission = new Admission(req.body);
    await admission.save();
   res
     .status(201)
     .json({ msg: "Admission created successfully", admission: newAdmission });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
},

// Get all admissions
getAdmissions: async (req, res) => {
  try {
    const admissions = await Admission.find()
      .populate("college_id")
      .populate("course_id");
    res.status(200).json(admissions);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
},

// Get a single admission entry by ID
getAdmissionById: async (req, res) => {
  try {
    const admission = await Admission.findById(req.params.id)
      .populate("college_id")
      .populate("course_id");
    if (!admission)
      return res.status(404).json({ msg: "Admission entry not found" });
    res.status(200).json(admission);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
},

// Update an admission entry by ID
updateAdmission: async (req, res) => {
  try {
    const admission = await Admission.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!admission)
      return res.status(404).json({ msg: "Admission entry not found" });
    res.status(200).json(admission);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
},

// Delete an admission entry by ID
deleteAdmission: async (req, res) => {
  try {
    const admission = await Admission.findByIdAndDelete(req.params.id);
    if (!admission)
      return res.status(404).json({ msg: "Admission entry not found" });
    res.status(200).json({ msg: "Admission entry deleted successfully" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
}

}

module.exports = admissionCtrl;
