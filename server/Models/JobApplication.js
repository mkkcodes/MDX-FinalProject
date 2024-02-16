const mongoose = require('mongoose')

//create job application schema
const jobApplicationSchema = new mongoose.Schema({
    jobID: mongoose.Schema.Types.ObjectId,
    applicantID: mongoose.Schema.Types.ObjectId,
    status: String,
    message: String,
    resume: String,
})

const JobApplication = mongoose.model('JobApplication', jobApplicationSchema)

module.exports = JobApplication