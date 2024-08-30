const Admin = require("../models/adminSchema");
const jwt = require("jsonwebtoken");

const authAdmin = async (req, res, next) => {
  try {
    const token = req.header("Authorization");

    if (!token) {
      return res.status(400).json({ msg: "Invalid Authentication" });
    }

    jwt.verify(
      token,
      process.env.ACCESS_TOKEN_SECRET,
      async (err, decodedAdmin) => {
        if (err) {
          return res.status(400).json({ msg: "Invalid Authentication" });
        }

        req.user = decodedAdmin; // Set the decoded admin info to req.user

        // Fetch the admin from the database
        const admin = await Admin.findOne({ _id: req.user.id });

        if (!admin) {
          return res.status(400).json({ msg: "Admin not found" });
        }

        if (admin.role === 0) {
          return res.status(400).json({ msg: "Admin Resources Access Denied" });
        }

        next();
      }
    );
  } catch (err) {
    return res.status(500).json({ msg: err.message });
  }
};

module.exports = authAdmin;
