const express = require('express')
const app = express()
const mongoose = require('mongoose')
require('dotenv').config()
const bodyparser = require('body-parser')
const userRouter = require('./Routes/userRouter')
const recruiterRouter = require('./Routes/recruiterRouter')


//connect to mongodb atlas
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log("connected to the mongodb atlas"))
    .catch((err) => console.log(err))

//middlewares
app.use(bodyparser.json())


//routes
app.use('/users', userRouter)
app.use('/recruiters', recruiterRouter)


//server listen
app.listen(5000, () => {
    console.log("Server is starting at 5000")
})