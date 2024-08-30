const Placement = require("../models/placementSchema");


const placementCtrl = {
    // Create a new placement entry
createPlacement: async (req, res) => {
  try {
    const placement = new Placement(req.body);
    await placement.save();
    res.status(201).json(placement);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
},

// Get all placement statistics
getPlacements: async (req, res) => {
  try {
    const placements = await Placement.find()
      .populate("college_id")
      .populate("course_id");
    res.status(200).json(placements);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
},
// Get a single placement entry by ID
getPlacementById: async (req, res) => {
  try {
    const placement = await Placement.findById(req.params.id)
      .populate("college_id")
      .populate("course_id");
    if (!placement)
      return res.status(404).json({ msg: "Placement entry not found" });
    res.status(200).json(placement);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
},

// Update a placement entry by ID
updatePlacement: async (req, res) => {
  try {
    const placement = await Placement.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!placement)
      return res.status(404).json({ msg: "Placement entry not found" });
    res.status(200).json(placement);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
},

// Delete a placement entry by ID
deletePlacement: async (req, res) => {
  try {
    const placement = await Placement.findByIdAndDelete(req.params.id);
    if (!placement)
      return res.status(404).json({ msg: "Placement entry not found" });
    res.status(200).json({ msg: "Placement entry deleted successfully" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
}

}
module.exports = placementCtrl;
