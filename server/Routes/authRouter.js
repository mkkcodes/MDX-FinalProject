const app = require('express');
require('dotenv').config();
const authRouter = app.Router();
const AuthController = require('../Controllers/AuthController');
const { isAuthenticated, isAuthenticatedRecruiter } = require('../Middleware/authMiddleware');
const passport = require('../Middleware/passportConfig');

authRouter.post('/user/register', passport.authenticate('local-signup', { session: true }), AuthController.registerUser);
authRouter.post('/user/login', passport.authenticate('local'), AuthController.loginUser);
authRouter.post('/user/logout', AuthController.logoutUser);
authRouter.post('/recruiter/register', passport.authenticate('local-recruiter-signup', { session: true }), AuthController.registerRecruiter);
authRouter.post('/recruiter/login', passport.authenticate('local-recruiter'), AuthController.loginRecruiter);
authRouter.post('/recruiter/logout', AuthController.logoutRecruiter);

authRouter.get('/user/checkSession', isAuthenticated, AuthController.checkUserSession);
authRouter.get('/recruiter/checkSession', isAuthenticatedRecruiter, AuthController.checkRecruiterSession);

module.exports = authRouter;