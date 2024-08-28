const Users=require('../models/userSchema')

const usersCtrl = {
  register: async(req, res) => {
    try {
        const { fName, lName, email, phone,password } = req.body;
        const user=await Users.findOne({email})
        if (user) return res.status(400).json({ msg: "User Already Exist !" })
        
        if (password.length < 6) return res.status(400).json({ msg: "Password must be 6 character" })
        
        if (phone.length !== 10) return res.status(400).json({ msg: "Unvalid Phone No." }) 
        
        const newUser = new Users({
          fName,
          lName,
          email,
          phone,
          password
        });
       
        //save to MongoDB
        await newUser.save()
          
        
       res.json({msg:"Registration Successful "})
    } catch (err) {
      return res.status(500).json({ msg: err.message });
    }
    },
    // login: async (req, res) => {
    //     const users=Users.findById
    // }
};

module.exports = usersCtrl;
