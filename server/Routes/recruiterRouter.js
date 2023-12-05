const app = require('express')
const recruiterRouter = app.Router()
const Recruiter = require('../Models/Recruiter')


//GET route to get all recruiters
recruiterRouter.get('/', async (req, res) => {
    const recruiter = await Recruiter.find()
    res.status(200).json(recruiter)
})


//POST route to register the recruiter
recruiterRouter.post('/', (req, res) => {
    const recruiter = new Recruiter({
        name: req.body.name,
        email: req.body.email,
        password: req.body.password
    })

    recruiter.save()
        .then(() => res.status(201).send('recruiter is saved successfully.'))
        .catch((err) => res.status(500).send('Error saving the recruiter'))
})

module.exports = recruiterRouter