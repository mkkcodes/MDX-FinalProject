const app = require('express')
const jobRouter = app.Router()
const Job = require('../Models/Job')

//GET route to get all the jobs
jobRouter.get('/', async (req, res) => {
    try {
        const jobs = await Job.find()
        res.status(200).json(jobs)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
})



//POST route to add a new job
jobRouter.post('/', async (req, res) => {
    const job = new Job({
        title: req.body.title,
        description: req.body.description,
        recruiterID: req.body.recruiterID,
        location: req.body.location,
        tags: req.body.tags,
        salary: req.body.salary,
        rewardPoints: req.body.rewardPoints,
    })
    try {
        const newJob = await job.save()
        res.status(201).json(newJob)
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
})

module.exports = jobRouter