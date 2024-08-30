const College = require("../models/collegeSchema");

const collegeCtrl = {
  // Create a new college
  createCollege: async (req, res) => {
    try {
      const { name, type, address } = req.body;

      // Validate required fields
      if (!name || !type || !address) {
        return res.status(400).json({ msg: "Missing required fields" });
      }

      // Check if college already exists
      const existingCollege = await College.findOne({ name, address });
      if (existingCollege) {
        return res.status(400).json({ msg: "This college already exists" });
      }

      const college = new College(req.body);
      await college.save();
      res.status(201).json({msg:"College Created"});
    } catch (err) {
      res.status(500).json({ msg: err.message });
    }
  },

  // Get all colleges
  getColleges: async (req, res) => {
    try {
      const colleges = await College.find(); // Ensure `find` is available
      res.status(200).json(colleges);
    } catch (err) {
      res.status(500).json({ msg: err.message });
    }
  },

  // Get a single college by ID
  getCollegeById: async (req, res) => {
    try {
      const college = await College.findById(req.params.id);
      if (!college) return res.status(404).json({ msg: "College not found" });
      res.status(200).json(college);
    } catch (err) {
      res.status(500).json({ msg: err.message });
    }
  },

  // Update a college by ID
  updateCollege: async (req, res) => {
    try {
      const updatedCollege = await College.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
        }
      );
      if (!updatedCollege)
        return res.status(404).json({ msg: "College not found" });
      res.status(200).json({msg:"Updated Successfully"});
    } catch (err) {
      res.status(500).json({ msg: err.message });
    }
  },

  // Delete a college by ID
  deleteCollege: async (req, res) => {
    try {
      const deletedCollege = await College.findByIdAndDelete(req.params.id);
      if (!deletedCollege)
        return res.status(404).json({ msg: "College not found" });
      res.status(200).json({ msg: "College deleted successfully" });
    } catch (err) {
      res.status(500).json({ msg: err.message });
    }
  },
};

module.exports = collegeCtrl;
