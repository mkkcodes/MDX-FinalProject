const express = require('express')
const app = express()
const mongoose = require('mongoose')
require('dotenv').config()
const bodyparser = require('body-parser')
const userRouter = require('./Routes/userRouter')
const recruiterRouter = require('./Routes/recruiterRouter')
const authRouter = require('./Routes/authRouter')
const jobRouter = require('./Routes/jobRouter')
const session = require('express-session')
const passport = require('./Middleware/passportConfig')
const cors = require('cors')
const { isAuthenticated } = require('./Middleware/authMiddleware')

//connect to mongodb atlas
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log("connected to the mongodb atlas"))
    .catch((err) => console.log(err))

//middlewares
app.use(bodyparser.json())
app.use(bodyparser.urlencoded({ extended: true }))

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}))

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    cookie: { maxAge: 24 * 60 * 60 * 1000 },
    saveUninitialized: true,
}))

app.use(passport.initialize())
app.use(passport.session())
//routes
app.use('/users', isAuthenticated, userRouter)
app.use('/', authRouter)
app.use('/recruiters', recruiterRouter)
app.use('/jobs', jobRouter)
// app.use('/', passport.authenticate('jwt', { session: false }), gamificationRouter);

app.use(function (err, req, res, next) {
    res.status(err.status || 500);
    res.json({ error: err });
});

//server listen
app.listen(8000, () => {
    console.log("Server is starting at 5000")
})