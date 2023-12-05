const express = require('express')
const app = express()
const mongoose = require('mongoose')
require('dotenv').config()

//connect to mongodb atlas
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log("connected to the mongodb atlas"))
    .catch((err) => console.log(err))



//server listen
app.listen(5000, () => {
    console.log("Server is starting at 5000")
})