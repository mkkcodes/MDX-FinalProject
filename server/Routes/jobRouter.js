const app = require('express')
const jobRouter = app.Router()
const Job = require('../Models/Job')
const Recruiter = require('../Models/Recruiter')
const User = require('../Models/User')
const Badge = require('../Models/Badge')

//GET route to get all the jobs
jobRouter.get('/', async (req, res) => {
    try {
        const jobs = await Job.find()
        res.status(200).json(jobs)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
})

//GET route to get a specific job
jobRouter.get('/:id', async (req, res) => {
    try {
        const job = await Job.findById(req.params.id)
        res.status(200).json(job)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
})

//GET route to get recruiter's jobs
jobRouter.get('/recruiter/:id', async (req, res) => {
    try {
        const jobs = await Job.find({ 'recruiter.recruiterID': req.params.id })
        res.status(200).json(jobs)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
})

//GET route to get user's applied jobs
jobRouter.get('/applied/:id', async (req, res) => {
    try {
        const user = await User.findById(req.params.id)
        const appliedJobs = user.appliedJobs
        res.status(200).json(appliedJobs)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
})

//POST route to add a new job
jobRouter.post('/', async (req, res) => {
    const recruiter = await Recruiter.findById(req.body.recruiterID)
    const job = new Job({
        title: req.body.title,
        description: req.body.description,
        recruiter: {
            recruiterID: recruiter._id,
            name: recruiter.name,
            location: recruiter.location,
            image: recruiter.image,
        },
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

//PUT route to update job details
jobRouter.put('/:id', async (req, res) => {
    const job = await Job.findById(req.params.id)
    job.title = req.body.title || job.title
    job.description = req.body.description || job.description
    job.location = req.body.location || job.location
    job.salary = req.body.salary || job.salary
    job.tags = req.body.tags || job.tags
    job.rewardPoints = req.body.rewardPoints || job.rewardPoints
    job.appliable = req.body.appliable !== undefined ? req.body.appliable : job.appliable;
    try {
        const updatedJob = await job.save()
        res.status(200).json(updatedJob)
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
})

//PUT route to update applicants 
jobRouter.put('/application/:id', async (req, res) => {
    const job = await Job.findById(req.params.id)
    job.applicants.push(req.body)
    const user = await User.findById(req.body.applicantID)
    user.appliedJobs.push({
        jobID: job._id,
        jobTitle: job.title,
        description: job.description,
        recruiterID: job.recruiter.recruiterID,
        recruiterName: job.recruiter.name,
        location: job.location,
        tags: job.tags,
        salary: job.salary,
        status: req.body.status,
    })
    const challenge = user.challenges.find(challenge => challenge.name === 'Challenge 3')
    if (challenge.progressStatus + 1 === 3 && challenge.completionDate === null) {
        challenge.progressStatus += 1
        const badge = challenge.rewardBadgeID
        const badgeData = await Badge.findById(badge)
        user.badges.push({
            badgeID: badge,
            name: badgeData.name,
            description: badgeData.description,
            icon: badgeData.icon,
            dateEarned: Date.now()
        })
        user.rewardPoints += 10
        user.notifications.push(
            {
                title: 'Challenge 3 Completed!',
                message: 'You have applied for 3 jobs and earned a badge!',
                type: 'challenge success',
                date: Date.now()
            },
            {
                title: 'Reward Points!',
                message: 'You have earned 10 reward points for completing a challenge!',
                type: 'reward points',
                date: Date.now()
            }
        )
    } else {
        challenge.progressStatus += 1
    }

    user.rewardPoints += job.rewardPoints
    user.notifications.push({
        title: 'Job Application',
        message: `You have applied for the job ${job.title}`,
        notiType: 'job application',
        type: 'job application',
        date: Date.now(),
    }, {
        title: 'Reward Points!',
        message: `You have earned ${job.rewardPoints} reward points for applying for the job ${job.title}`,
        notiType: 'reward points',
        type: 'reward points',
        date: Date.now()
    })
    try {
        const updatedJob = await job.save()
        const updatedUser = await user.save()
        res.status(200).json({ updatedJob, updatedUser })
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
})

// PUT route to update job status
jobRouter.put('/status/:id', async (req, res) => {
    const job = await Job.findById(req.params.id)
    const applicant = job.applicants.find(applicant => applicant.applicantID == req.body.applicantID)
    const user = await User.findById(req.body.applicantID)
    const appliedJob = user.appliedJobs.find(appliedJob => appliedJob.jobID == req.params.id)
    appliedJob.status = req.body.status
    appliedJob.message = req.body.message || appliedJob.message
    applicant.status = req.body.status
    applicant.message = req.body.message || applicant.message
    try {
        const updatedJob = await job.save()
        const updatedUser = await user.save()
        const updatedApplicant = updatedJob.applicants.find(applicant => applicant.applicantID == req.body.applicantID)
        res.status(200).json(updatedApplicant)
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
})

module.exports = jobRouter