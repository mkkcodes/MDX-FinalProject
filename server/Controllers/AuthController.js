const passport = require('../Middleware/passportConfig');

exports.registerUser = (req, res) => {
    res.status(200).json({ type: 'user', user: req.user.id, message: 'User registered successfully' });
};

exports.loginUser = (req, res) => {
    if (req.authInfo && req.authInfo.status === 401) {
        res.status(401).send(req.authInfo.message);
    } else {
        res.status(200).json({ user: req.user.id, type: 'user' });
    }
}

exports.logoutUser = (req, res) => {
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
};

exports.registerRecruiter = (req, res) => {
    res.status(200).json({ type: 'recruiter', user: req.user.id, message: 'Recruiter registered successfully' });
};

exports.loginRecruiter = (req, res) => {
    if (req.authInfo && req.authInfo.status === 401) {
        res.status(401).send(req.authInfo.message);
    } else {
        res.status(200).json({ user: req.user.id, type: 'recruiter' });
    }
};

exports.logoutRecruiter = (req, res) => {
    req.logout(function (err) {
        if (err) { return next(err); }
        res.redirect('/');
    });
};

exports.checkUserSession = (req, res) => {
    res.status(200).json({ user: req.user.id, type: 'user' });
};

exports.checkRecruiterSession = (req, res) => {
    res.status(200).json({ user: req.user.id, type: 'recruiter' });
};