const app = require('express')
const recruiterRouter = app.Router()
const Recruiter = require('../Models/Recruiter')
const { upload, deleteImage } = require('../Middleware/s3config')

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

recruiterRouter.put('/:id', upload.single('image'), async (req, res) => {
    const recruiter = await Recruiter.findById(req.params.id)
    if (recruiter) {
        if (req.file && req.file.location !== recruiter.image) {
            const oldImageKey = recruiter.image.replace('https://mdx-final-project.s3.eu-west-2.amazonaws.com/', '');
            if (oldImageKey !== 'unnamed.png') {
                await deleteImage(oldImageKey);
            }
        }
        recruiter.name = req.body.name || recruiter.name
        recruiter.email = req.body.email || recruiter.email
        recruiter.password = req.body.password || recruiter.password
        recruiter.location = req.body.location || recruiter.location
        recruiter.description = req.body.description || recruiter.description
        recruiter.image = req.file.location || recruiter.image

        const updatedRecruiter = await recruiter.save()
        res.status(200).json(updatedRecruiter)
    } else {
        res.status(404).send('Recruiter not found')
    }
});

module.exports = recruiterRouter