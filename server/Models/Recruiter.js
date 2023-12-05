const mongoose = require('mongoose')

//create recruiter schema
const recruiterSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Name is required']
    },
    email: {
        type: String,
        required: [true, 'Email is required']
    },
    password: {
        type: String,
        required: [true, 'Password is required']
    }
})

const Recruiter = mongoose.model('Recruiter', recruiterSchema)

module.exports = Recruiter