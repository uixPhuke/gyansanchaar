const express = require('express')
const app = express()
require("dotenv").config()
const mongoose = require('mongoose')
const cookieParser=require('cookie-parser')

app.use(express.json()); // Middleware to parse JSON
app.use(cookieParser())

const PORT = process.env.PORT || 5000

app.get('/', (req, res) => {
    res.json({msg:"GayanSanchaar Server"})
})

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);

});

//connect MongoDB
const URI = process.env.MONGODB_URL;
// console.log(process.env.MONGODB_URL);

mongoose.connect(URI).then(() => {
    console.log('MongoDB is Connected')
}).catch(err=>{
    console.log(err)
})

//Routes

app.use('/user', require('./routers/usersRouter'))
app.use('/admin', require('./routers/adminRoutes'))
app.use("/api/colleges", require('./routers/collegeRouter'));
app.use("/api", require('./routers/courseRoutes'));
app.use("/api", require('./routers/admissionRoutes'));
app.use("/api", require('./routers/reviewRoutes'));
app.use("/api", require('./routers/facilityRoutes'));
app.use("/api", require('./routers/placementRoutes'));
