const app = require('express')
const authRouter = app.Router()
const User = require('../Models/User')
const passport = require('../Middleware/passportConfig')
const bcrypt = require('bcryptjs');

//POST route to register and authenticate the user
authRouter.post('/user/register', passport.authenticate('local-signup', { session: false }), (req, res) => {
    res.json({ message: 'User registered successfully' })

})
//POST route to login the user
authRouter.post('/user/login', passport.authenticate('local', {
    successRedirect: '/dashboard',
    failureRedirect: '/login',
}));

//POST route to logout the user
authRouter.post('/user/logout', (req, res) => {
    req.logout(function (err) {
        if (err) { return next(err); }
        res.redirect('/');
    });
});

//POST route to register and authenticate the recruiter
authRouter.post('/recruiter/register', passport.authenticate('local-recruiter-signup', { session: false }), (req, res) => {
    res.json({ message: 'Recruiter registered successfully' })
})

//POST route to login the recruiter
authRouter.post('/recruiter/login', passport.authenticate('local-recruiter', {
    successRedirect: '/dashboard',
    failureRedirect: '/login',
}));

//POST route to logout the recruiter
authRouter.post('/recruiter/logout', (req, res) => {
    req.logout(function (err) {
        if (err) { return next(err); }
        res.redirect('/');
    });
});


module.exports = authRouter