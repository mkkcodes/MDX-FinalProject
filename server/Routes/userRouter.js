const app = require('express')
const userRouter = app.Router()
const User = require('../Models/User')
const upload = require('../Middleware/s3config')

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
userRouter.put('/:id', upload.single('image'), async (req, res) => {
    try {
        const { id } = req.params;
        const { name, email } = req.body;
        const file = req.file;

        const imageUrl = file.location; // multer-s3 adds the 'location' field to the file object

        const updatedUser = await User.findByIdAndUpdate(id, { name, email, image: imageUrl }, { new: true });

        if (!updatedUser) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.status(200).json(updatedUser);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});




module.exports = userRouter