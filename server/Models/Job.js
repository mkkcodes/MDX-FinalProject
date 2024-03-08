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
    recruiterID: {
        type: mongoose.Schema.Types.ObjectId,
        required: [true, 'Recruiter ID is required']
    },
    location: String,
    tags: [String],
    salary: String,
    rewardPoints: {
        type: Number,
        default: 10
    }
})

const Job = mongoose.model('Job', jobSchema)

module.exports = Job