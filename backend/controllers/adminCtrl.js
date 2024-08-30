const Admin = require("../models/adminSchema");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

const adminCtrl = {
  register: async (req, res) => {
    try {
      const { name, email,  password,role } = req.body;
      const admin = await Admin.findOne({ email });
      if (admin) return res.status(400).json({ msg: "Admin Already Exist !" });
      
      if (password.length < 6)
        return res.status(400).json({ msg: "Password must be 6 character" });

    
      //password Encyption
      const passwordHash = await bcrypt.hash(password, 10);
      const newAdmin = new Admin({
        name,
          email,
        role,
        password: passwordHash,
      });

      //save to MongoDB
      await newAdmin.save();

      res.json({ msg: "Registration Successful " });
    } catch (err) {
      return res.status(500).json({ msg: err.message });
    }
  },
  refreshtoken: async (req, res) => {
    try {
      const rf_token = req.cookies.refreshtoken;

      if (!rf_token)
        return res.status(400).json({ msg: "Please Login or Register" });

      jwt.verify(rf_token, process.env.REFRESH_TOKEN_SECRET, (err, admin) => {
        if (err)
          return res.status(400).json({ msg: "Please Login or Register" });

        const accesstoken = createAccessToken({ id: admin.id });
        res.json({ admin, accesstoken });
      });
    } catch (err) {
      return res.status(500).json({ msg: err.message });
    }
  },
  login: async (req, res) => {
    try {
      const { email, password } = req.body;
      const admin = await Admin.findOne({ email });

      if (!admin) return res.status(400).json({ msg: "Admin does not exist" });
      const isMatch = await bcrypt.compare(password, admin.password);
      if (!isMatch) return res.status(400).json({ msg: "Incorrect Password" });

      const accesstoken = createAccessToken({ id: admin._id });
      const refreshtoken = createRefreshtoken({ id: admin._id });

      res.cookie("refreshtoken", refreshtoken, {
        httpOnly: true,
        path: "/admin/refresh_token",
      });
      res.json({ accesstoken });
    } catch (err) {
      return res.status(500).json({ msg: err.message });
    }
  },
  logout: async (req, res) => {
    try {
      res.clearCookie("refreshtoken", { path: "/admin/refresh_token" });
      return res.json({ msg: "Log Out" });
    } catch (err) {
      return res.status(500).json({ msg: err.message });
    }
  },
};

const createAccessToken = (payload) => {
  return jwt.sign(payload, process.env.ACCESS_TOKEN_SECRET, {
    expiresIn: "1d",
  });
};
const createRefreshtoken = (payload) => {
  return jwt.sign(payload, process.env.REFRESH_TOKEN_SECRET, {
    expiresIn: "7d",
  });
};

module.exports = adminCtrl;
