const Users = require('../models/userSchema')
const jwt = require('jsonwebtoken')
const bcrypt=require('bcrypt')

const usersCtrl = {
  register: async(req, res) => {
    try {
      const { fName, lName, email, phone, password } = req.body;
      const user = await Users.findOne({ email });
      if (user) return res.status(400).json({ msg: "User Already Exist !" });
      // Check if phone number is already registered
      const userWithPhone = await Users.findOne({ phone });
      if (userWithPhone)
        return res
          .status(400)
          .json({ msg: "Phone number already registered!" });
      if (password.length < 6)
        return res.status(400).json({ msg: "Password must be 6 character" });

      if (phone.length !== 10)
        return res.status(400).json({ msg: "Unvalid Phone No." });

      //password Encyption
      const passwordHash = await bcrypt.hash(password, 10);
      const newUser = new Users({
        fName,
        lName,
        email,
        phone,
        password: passwordHash,
      });

      //save to MongoDB
      await newUser.save();

      res.json({ msg: "Registration Successful " });
    } catch (err) {
      return res.status(500).json({ msg: err.message });
    }
  },
  refreshtoken: async (req, res) => {
    try {
      const rf_token = req.cookies.refreshtoken
      
      if (!rf_token) 
        return res.status(400).json({ msg: "Please Login or Register" })
      
      jwt.verify(rf_token, process.env.REFRESH_TOKEN_SECRET, (err, user) => {
        if (err)
          return res.status(400).json({ msg: "Please Login or Register" });

        const accesstoken = createAccessToken({ id: user.id })
        res.json({ user, accesstoken })
      })   
    } catch (err) {
      return res.status(500).json({msg:err.message})
    }
  },
  login: async (req, res) => {
    try {
      const { email, password } = req.body;
      const user = await Users.findOne({ email })

      if(!user) return res.status(400).json({msg:"User does not exist"})
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) return res.status(400).json({ msg: "Incorrect Password" })
      
      const accesstoken = createAccessToken({ id: user._id })
      const refreshtoken = createRefreshtoken({ id: user._id })
      
      res.cookie('refreshtoken', refreshtoken, {
        httpOnly: true,
        path:"/user/refresh_token"
      })
      res.json({accesstoken})
    } catch (err) {
      return res.status(500).json({msg:err.message})
    }
  },
  logout: async (req, res) => {
    try {
      res.clearCookie("refreshtoken", { path: "/user/refresh_token" })
      return res.json({msg:"Log Out"})
    } catch (err) {
      return res.status(500).json({msg:err.message})
    }
  }
};

const createAccessToken = (payload) => {
  return jwt.sign(payload, process.env.ACCESS_TOKEN_SECRET, {
    expiresIn:"1d"
  })
}
const createRefreshtoken = (payload) => {
  return jwt.sign(payload, process.env.REFRESH_TOKEN_SECRET, {
    expiresIn:"7d"
  })
}

module.exports = usersCtrl;
