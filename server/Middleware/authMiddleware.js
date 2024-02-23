const isAuthenticated = (req, res, next) => {
    if (req.isAuthenticated() && req.user.type === 'user') {
        return next();
    }
    res.status(401).json({ message: 'Unauthorized' })
}

const isAuthenticatedRecruiter = (req, res, next) => {
    if (req.isAuthenticated() && req.user.type === 'recruiter') {
        return next();
    }
    res.status(401).json({ message: 'Unauthorized' })
}

module.exports = { isAuthenticated, isAuthenticatedRecruiter }