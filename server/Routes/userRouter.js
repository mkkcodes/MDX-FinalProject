const app = require('express')
const userRouter = app.Router()
const User = require('../Models/User')
const { upload, deleteImage } = require('../Middleware/s3config')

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
userRouter.put('/:id', upload.single('image'), async (req, res) => {
    const user = await User.findById(req.params.id)
    if (user) {
        if (req.file && req.file.location !== user.image) {
            const oldImageKey = user.image.replace('https://mdx-final-project.s3.eu-west-2.amazonaws.com/', '');
            if (oldImageKey !== 'unnamed.png') {
                await deleteImage(oldImageKey);
            }
        }
        user.name = req.body.name || user.name
        user.email = user.email
        user.password = user.password
        user.location = req.body.location || user.location
        user.description = req.body.description || user.description
        user.image = req.file.location || user.image

        const updatedUser = await user.save()
        res.status(200).json(updatedUser)
    } else {
        res.status(404).send('User not found')
    }
});




module.exports = userRouter