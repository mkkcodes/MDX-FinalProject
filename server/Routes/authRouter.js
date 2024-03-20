const app = require('express')
require('dotenv').config()
const authRouter = app.Router()
const passport = require('../Middleware/passportConfig')
const jwt = require('jsonwebtoken')
const { isAuthenticated, isAuthenticatedRecruiter } = require('../Middleware/authMiddleware');
const MAX_AGE = 24 * 60 * 60 * 1000

//POST route to register and authenticate the user
authRouter.post('/user/register', passport.authenticate('local-signup', { session: true }), (req, res) => {
    res.status(200).json({ type: 'user', user: req.user.id, message: 'User registered successfully' })

})
//POST route to login the user
authRouter.post('/user/login', passport.authenticate('local'), (req, res) => {
    if (req.authInfo && req.authInfo.status === 401) {
        res.status(401).send(req.authInfo.message);
    } else {
        res.status(200).json({ user: req.user.id, type: 'user' });
    }
});

// authRouter.post('/user/login', async (req, res, next) => {
//     passport.authenticate('local', async (err, user, info) => {
//         try {
//             if (err || !user) {
//                 const error = new Error('An error occured');
//                 return next(error)
//             }
//             req.login(user, { session: false }, async (error) => {
//                 if (error) return next(error)

//                 const body = { _id: user._id, email: user.email }
//                 const token = jwt.sign({ user: body }, process.env.JWT_SECRET)
//                 res.cookie('jwt', token, { httpOnly: true, secure: false, maxAge: MAX_AGE })
//                 return res.json({ user_id: user._id, token: token })
//             })
//         } catch (error) {
//             return next(error);
//         }
//     })(req, res, next)
// })

//POST route to logout the user
authRouter.post('/user/logout', (req, res) => {
    req.logout(function (err) {
        if (err) { return next(err); }
        req.session.destroy(err => {
            if (err) {
                return res.json({ message: 'Error while logging out' });
            }
            res.clearCookie('connect.sid');
            res.json({ message: 'You are logged out' });
        });
    });
});

//POST route to register and authenticate the recruiter
authRouter.post('/recruiter/register', passport.authenticate('local-recruiter-signup', { session: true }), (req, res) => {
    res.status(200).json({ type: 'recruiter', user: req.user.id, message: 'Recruiter registered successfully' })
})

//POST route to login the recruiter
authRouter.post('/recruiter/login', passport.authenticate('local-recruiter'), (req, res) => {
    if (req.authInfo && req.authInfo.status === 401) {
        res.status(401).send(req.authInfo.message);
    } else {
        res.status(200).json({ user: req.user.id, type: 'recruiter' });
    }
});

//POST route to logout the recruiter
authRouter.post('/recruiter/logout', (req, res) => {
    req.logout(function (err) {
        if (err) { return next(err); }
        res.redirect('/');
    });
});

authRouter.get('/user/checkSession', isAuthenticated, (req, res) => {
    res.status(200).json({ user: req.user.id, type: 'user' });
})

authRouter.get('/recruiter/checkSession', isAuthenticatedRecruiter, (req, res) => {
    res.status(200).json({ user: req.user.id, type: 'recruiter' });
})

module.exports = authRouter