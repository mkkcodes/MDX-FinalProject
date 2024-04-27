const express = require('express');
const userRouter = express.Router();
const UserController = require('../Controllers/UserController');
const { uploadImage, uploadPdf } = require('../Middleware/s3config');

userRouter.get('/', UserController.getAllUsers);
userRouter.get('/leaderboard', UserController.getLeaderboard);
userRouter.get('/:userId', UserController.getUserById);

userRouter.post('/:id/resume', uploadPdf.single('resume'), UserController.uploadResume);

userRouter.put('/image/:id', uploadImage.single('image'), UserController.updateUserImage);
userRouter.put('/:id', UserController.updateUserInfo);
userRouter.put('/notification/:id', UserController.updateNotificationStatus);
userRouter.put('/heart/:id', UserController.updateHeart);

userRouter.delete('/:id/resume/:resumeId', UserController.deleteResume);

module.exports = userRouter;