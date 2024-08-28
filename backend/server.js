const express = require('express')
const app = express()
require("dotenv").config()
const mongoose = require('mongoose')

app.use(express.json()); // Middleware to parse JSON

const PORT = process.env.PORT || 5000

app.get('/', (req, res) => {
    res.json({msg:"GayanSanchaar Server"})
})

app.listen(PORT, () => {
    console.log('Server is running at', PORT);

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

app.use('/user',require('./routers/usersRouter'))

