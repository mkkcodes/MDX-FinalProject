const mongoose = require('mongoose')

//create job schema
const jobSchema = new mongoose.Schema({
    title: String,
    description: String,
    recruiterID: mongoose.Schema.Types.ObjectId,
    location: String,
    salary: String,
    rewardPoints: String,
})

const Job = mongoose.model('Job', jobSchema)

module.exports = Job