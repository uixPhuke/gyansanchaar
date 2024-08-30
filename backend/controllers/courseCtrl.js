const Course = require("../models/courseSchema");

const courseCtrl = {
    // Create a new course
createCourse: async (req, res) => {
  try {
    const course = new Course(req.body);
    await course.save();
    res.status(201).json(course);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
},

// Get all courses
getCourses: async (req, res) => {
  try {
    const courses = await Course.find().populate("college_id");
    res.status(200).json(courses);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
},

// Get a single course by ID
getCourseById: async (req, res) => {
  try {
    const course = await Course.findById(req.params.id).populate("college_id");
    if (!course) return res.status(404).json({ msg: "Course not found" });
    res.status(200).json(course);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
},

// Update a course by ID
updateCourse: async (req, res) => {
  try {
    const course = await Course.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!course) return res.status(404).json({ msg: "Course not found" });
    res.status(200).json(course);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
},

// Delete a course by ID
deleteCourse: async (req, res) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);
    if (!course) return res.status(404).json({ msg: "Course not found" });
    res.status(200).json({ msg: "Course deleted successfully" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
}

}

module.exports=courseCtrl

