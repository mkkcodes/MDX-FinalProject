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

//GET route to get all users sorted by reward points
userRouter.get('/leaderboard', async (req, res) => {
    let users = await User.find().sort({ rewardPoints: -1 })
    users = users.map(user => {
        return {
            _id: user._id,
            name: user.name,
            rewardPoints: user.rewardPoints,
            badgeCount: user.badges.length,
            completedChallenges: user.challenges.filter(challenge => challenge.progressStatus === challenge.processGoal).length,
            badges: user.badges,
        }
    })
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

// PUT route to update user image
userRouter.put('/image/:id', uploadImage.single('image'), async (req, res) => {
    const user = await User.findById(req.params.id)
    if (user) {
        if (req.file && req.file.location !== user.image) {
            const oldImageKey = user.image.replace('https://mdx-final-project.s3.eu-west-2.amazonaws.com/', '');
            if (oldImageKey !== 'profile/unnamed.png') {
                await deleteImage(oldImageKey);
            } else {
                const challenge = user.challenges.find(challenge => challenge.name === 'Challenge 1')
                challenge.progressStatus += 1
                challenge.completionDate = Date.now()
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
                user.notifications.push({
                    title: 'Challenge 1 Completed!',
                    message: 'You have changed a profile picture and earned a badge!',
                    notiType: 'challenge success',
                    date: Date.now(),
                    isNotOpened: true
                }, {
                    title: 'Reward Points!',
                    message: 'You have earned 10 reward points for completing a challenge!',
                    notiType: 'reward points',
                    date: Date.now(),

                })
            }
        }
        user.image = req.file.location || user.image

        const updatedUser = await user.save()
        res.status(200).json(updatedUser)
    } else {
        res.status(404).send('User not found')
    }
});

// PUT route to update user information
userRouter.put('/:id', async (req, res) => {
    const user = await User.findById(req.params.id)
    if (user) {
        user.name = req.body.name || user.name
        user.phone = req.body.phone || user.phone
        user.skills = req.body.skills || user.skills
        const updatedUser = await user.save()
        res.status(200).json(updatedUser)
    } else {
        res.status(404).send('User not found')
    }
})

//upload a resume
userRouter.post('/:id/resume', uploadPdf.single('resume'), async (req, res) => {
    const user = await User.findById(req.params.id)
    if (user && req.file) {
        user.resumes.push({
            resumeFile: req.file.location,
            resumeName: req.file.originalname
        })
        const challenge = user.challenges.find(challenge => challenge.name === 'Challenge 2')
        if (challenge.progressStatus < 1) {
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
            user.notifications.push({
                title: 'Challenge 2 Completed!',
                message: 'You have uploaded a CV and earned a badge!',
                notiType: 'challenge success',
                date: Date.now()
            }, {
                title: 'Reward Points!',
                message: 'You have earned 10 reward points for completing a challenge!',
                notiType: 'reward points',
                date: Date.now()
            })
        }
        user.rewardPoints += 10
        user.notifications.push({
            title: 'Reward Points!',
            message: 'You have earned 10 reward points for uploading a CV!',
            notiType: 'reward points',
            date: Date.now()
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


//PUT route to update user noti status
userRouter.put('/notification/:id', async (req, res) => {
    const user = await User.findById(req.params.id)
    if (user) {
        user.notifications.forEach(notification => {
            notification.isNotOpened = false;
        });
        const updatedUser = await user.save();
        res.status(200).json(updatedUser);
    } else {
        res.status(404).send('User not found')
    }
})

module.exports = userRouter