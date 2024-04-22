const Recruiter = require('../Models/Recruiter');
const Job = require('../Models/Job');
const { deleteImage } = require('../Middleware/s3config');

exports.getAllRecruiters = async (req, res) => {
    const recruiter = await Recruiter.find()
    res.status(200).json(recruiter)
};

exports.getRecruiterById = async (req, res) => {
    const recruiter = await Recruiter.findById(req.params.id)
    if (recruiter) {
        res.status(200).json(recruiter)
    } else {
        res.status(404).send('Recruiter not found')
    }
};

exports.getRecruiterStatistics = async (req, res) => {
    const recruiter = await Recruiter.findById(req.params.id)
    if (recruiter) {
        const jobs = await Job.find({ 'recruiter.recruiterID': recruiter._id })
        const jobStatistics = {
            jobs: jobs,
            totalJobs: jobs.length,
            totalApplicants: jobs.reduce((acc, job) => acc + job.applicants.length, 0),
            totalReviewed: jobs.reduce((acc, job) => acc + job.applicants.filter(applicant => applicant.status === 'Reviewed').length, 0),
            totalShortList: jobs.reduce((acc, job) => acc + job.applicants.filter(applicant => applicant.status === 'Shortlisted').length, 0),
        }
        res.status(200).json(jobStatistics)
    } else {
        res.status(404).send('Recruiter not found')
    }
};


exports.updateRecruiter = async (req, res) => {
    const recruiter = await Recruiter.findById(req.params.id)
    if (recruiter) {
        recruiter.name = req.body.name || recruiter.name
        recruiter.location = req.body.location || recruiter.location
        recruiter.description = req.body.description || recruiter.description
        recruiter.phone = req.body.phone || recruiter.phone

        const updatedRecruiter = await recruiter.save()
        res.status(200).json(updatedRecruiter)
    } else {
        res.status(404).send('Recruiter not found')
    }
};

exports.updateRecruiterImage = async (req, res) => {
    const recruiter = await Recruiter.findById(req.params.id)
    if (recruiter) {
        if (req.file && req.file.location !== recruiter.image) {
            const oldImageKey = recruiter.image.replace('https://mdx-final-project.s3.eu-west-2.amazonaws.com/', '');
            if (oldImageKey !== 'unnamed.png') {
                await deleteImage(oldImageKey);
            }
        }
        recruiter.image = req.file.location || recruiter.image

        const updatedRecruiter = await recruiter.save()
        res.status(200).json(updatedRecruiter)
    } else {
        res.status(404).send('Recruiter not found')
    }
};