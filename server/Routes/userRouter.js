const app = require('express')
const userRouter = app.Router()
const User = require('../Models/User')

// GET route to get all users
userRouter.get('/', async (req, res) => {
    const users = await User.find()
    res.status(200).json(users)
})

// GET route to get a single user
userRouter.get('/:userId', async (req, res) => {
    const { userId } = req.params
    try {
        const user = await User.findById(userId)
        if (!user) {
            return res.status(404).json({ message: 'User not found' })
        }
        res.status(200).json(user)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
})

// PUT route to update user information
userRouter.put('/:id', async (req, res) => {
    try {
        const { id } = req.params
        const { name, email } = req.body

        const updatedUser = await User.findByIdAndUpdate(id, { name, email }, { new: true })

        if (!updatedUser) {
            return res.status(404).json({ message: 'User not found' })
        }

        res.status(200).json(updatedUser)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
})




module.exports = userRouter