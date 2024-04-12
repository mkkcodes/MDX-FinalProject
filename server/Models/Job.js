const mongoose = require('mongoose')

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
    recruiter: {
        recruiterID: mongoose.Schema.Types.ObjectId,
        name: String,
        location: String,
        image: String,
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
    applicants: [{
        applicantID: mongoose.Schema.Types.ObjectId,
        name: String,
        email: String,
        phone: String,
        skills: [String],
        status: String,
        coverLetter: String,
        message: String,
        resumeFile: String,
        resumeName: String
    }],

})

const Job = mongoose.model('Job', jobSchema)

module.exports = Job