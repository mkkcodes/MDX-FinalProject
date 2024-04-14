const mongoose = require('mongoose')

//create applicant schema
const applicantSchema = new mongoose.Schema({
    applicantID: mongoose.Schema.Types.ObjectId,
    name: String,
    email: String,
    phone: String,
    skills: [String],
    status: String,
    coverLetter: String,
    message: String,
    rewardPoints: Number,
    resumeFile: String,
    resumeName: String
})

//create recruiter schema
const recruiterSchema = new mongoose.Schema({
    recruiterID: mongoose.Schema.Types.ObjectId,
    name: String,
    location: String,
    image: String
})

//create job schema
const jobSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Title is required']
    },
    description: {
        type: String,
        required: [true, 'Description is required']
    },
    location: String,
    tags: [String],
    salary: String,
    appliable: {
        type: Boolean,
        default: true
    },
    rewardPoints: {
        type: Number,
        default: 10
    },
    recruiter: recruiterSchema,
    applicants: [applicantSchema]
})

const Job = mongoose.model('Job', jobSchema)

module.exports = Job