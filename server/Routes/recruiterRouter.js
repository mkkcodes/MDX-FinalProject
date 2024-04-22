const express = require('express');
const recruiterRouter = express.Router();
const RecruiterController = require('../Controllers/RecruiterController');
const { uploadImage } = require('../Middleware/s3config');

recruiterRouter.get('/', RecruiterController.getAllRecruiters);
recruiterRouter.get('/:id', RecruiterController.getRecruiterById);
recruiterRouter.get('/statistics/:id', RecruiterController.getRecruiterStatistics);

recruiterRouter.put('/:id', RecruiterController.updateRecruiter);
recruiterRouter.put('/image/:id', uploadImage.single('image'), RecruiterController.updateRecruiterImage);

module.exports = recruiterRouter;