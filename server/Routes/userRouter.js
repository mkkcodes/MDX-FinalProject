const app = require('express')
const userRouter = app.Router()
const User = require('../Models/User')


//GET route to get all users
userRouter.get('/', async (req, res) => {
    const user = await User.find()
    res.status(200).json(user)
})


//POST route to register the user
userRouter.post('/', (req, res) => {
    const user = new User({
        name: req.body.name,
        email: req.body.email,
        password: req.body.password
    })

    user.save()
        .then(() => res.status(201).send('User is saved successfully.'))
        .catch((err) => res.status(500).send('Error saving the user'))
})

module.exports = userRouter