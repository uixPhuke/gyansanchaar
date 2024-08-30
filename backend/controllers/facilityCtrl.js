const Facility = require("../models/facilitiesSchema");


const facilityCtrl = {
    
    // Create a new facility
    createFacility: async (req, res) => {
  try {
    const facility = new Facility(req.body);
    await facility.save();
    res.status(201).json(facility);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
},

// Get all facilities
getFacilities: async (req, res) => {
  try {
    const facilities = await Facility.find().populate("college_id");
    res.status(200).json(facilities);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
},

// Get a single facility by ID
getFacilityById: async (req, res) => {
  try {
    const facility = await Facility.findById(req.params.id).populate(
      "college_id"
    );
    if (!facility) return res.status(404).json({ msg: "Facility not found" });
    res.status(200).json(facility);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
},

// Update a facility by ID
updateFacility: async (req, res) => {
  try {
    const facility = await Facility.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!facility) return res.status(404).json({ msg: "Facility not found" });
    res.status(200).json(facility);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
},

// Delete a facility by ID
deleteFacility: async (req, res) => {
  try {
    const facility = await Facility.findByIdAndDelete(req.params.id);
    if (!facility) return res.status(404).json({ msg: "Facility not found" });
    res.status(200).json({ msg: "Facility deleted successfully" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
}

}

module.exports=facilityCtrl
