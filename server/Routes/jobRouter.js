const express = require('express');
const jobRouter = express.Router();
const JobController = require('../Controllers/JobController');

jobRouter.get('/', JobController.getAllJobs);
jobRouter.get('/:id', JobController.getJobById);
jobRouter.get('/recruiter/:id', JobController.getRecruiterJobs);
jobRouter.get('/applied/:id', JobController.getUserAppliedJobs);

jobRouter.post('/', JobController.addNewJob);

jobRouter.put('/:id', JobController.updateJobDetails);
jobRouter.put('/application/:id', JobController.updateJobApplication);
jobRouter.put('/status/:id', JobController.updateJobStatus);

module.exports = jobRouter;

module.exports = jobRouter