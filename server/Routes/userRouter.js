const app = require('express')
const userRouter = app.Router()
const User = require('../Models/User')
const { uploadImage, deleteImage, uploadPdf, deletePdf } = require('../Middleware/s3config')
const Badge = require('../Models/Badge')

// GET route to get all users
userRouter.get('/', async (req, res) => {
    const users = await User.find()
    res.status(200).json(users)
})

// GET route to get a single user
userRouter.get('/:userId', async (req, res) => {
    const { userId } = req.params
    try {
        const user = await User.findById(userId).select('-password')         //user will be returned without password
        if (!user) {
            return res.status(404).json({ message: 'User not found' })
        }
        res.status(200).json(user)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
})

// PUT route to update user information
userRouter.put('/:id', uploadImage.single('image'), async (req, res) => {
    const user = await User.findById(req.params.id)
    if (user) {
        if (req.file && req.file.location !== user.image) {
            const oldImageKey = user.image.replace('https://mdx-final-project.s3.eu-west-2.amazonaws.com/', '');
            if (oldImageKey !== 'profile/unnamed.png') {
                await deleteImage(oldImageKey);
            } else {
                //TODO give badge for uploading a profile picture
                const challenge = user.challenges.find(challenge => challenge.name === 'Challenge 1')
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
                user.points += 10
            }

        }
        user.name = req.body.name || user.name
        user.location = req.body.location || user.location
        user.description = req.body.description || user.description
        user.image = req.file.location || user.image

        const updatedUser = await user.save()
        res.status(200).json(updatedUser)
    } else {
        res.status(404).send('User not found')
    }
});

//upload a resume
userRouter.post('/:id/resume', uploadPdf.single('resume'), async (req, res) => {
    const user = await User.findById(req.params.id)
    console.log(req.file.originalname)
    if (user && req.file) {
        user.resumes.push({
            resumeFile: req.file.location,
            resumeName: req.file.originalname
        })
        const updatedUser = await user.save()
        res.status(200).json(updatedUser)
    } else {
        res.status(404).send('User not found')
    }
})

// DELETE resume from user
userRouter.delete('/:id/resume/:resumeId', async (req, res) => {
    const user = await User.findById(req.params.id)
    if (user) {
        const resume = user.resumes.find(resume => resume._id == req.params.resumeId)
        if (resume) {
            const resumeKey = resume.resumeFile.replace('https://mdx-final-project.s3.eu-west-2.amazonaws.com/', '');
            await deletePdf(resumeKey);
            user.resumes = user.resumes.filter(resume => resume._id != req.params.resumeId)
            await user.save()
            res.status(200).json(user)
        } else {
            res.status(404).send('Resume not found')
        }
    } else {
        res.status(404).send('User not found')
    }
})


module.exports = userRouter