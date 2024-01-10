const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const User = require('../Models/User');
const Recruiter = require('../Models/Recruiter');
const bcrypt = require('bcryptjs');


passport.use(
    "local-signup",
    new LocalStrategy(
        {
            usernameField: "email",
            passwordField: "password",
            passReqToCallback: true
        },
        async (req, email, password, done) => {
            try {
                // check if user exists
                const userExists = await User.findOne({ "email": email });
                if (userExists) {
                    return done(null, false, { message: "User already exists" })
                }
                const name = req.body.name
                // Create a new user with the user data provided
                const user = await User.create({ name, email, password });
                return done(null, user);
            } catch (error) {
                done(error);
            }
        }
    )
);

passport.use(
    "local",
    new LocalStrategy(
        {
            usernameField: "email",
            passwordField: "password",
        },
        async (email, password, done) => {
            try {
                const user = await User.findOne({ email: email });
                if (!user) return done(null, false);
                const isMatch = await user.matchPassword(password);
                if (!isMatch)
                    return done(null, false);
                // if passwords match return user
                return done(null, user);
            } catch (error) {
                console.log(error)
                return done(error, false);
            }
        }
    )
);

passport.use(
    "local-recruiter-signup",
    new LocalStrategy(
        {
            usernameField: "email",
            passwordField: "password",
            passReqToCallback: true
        },
        async (req, email, password, done) => {
            try {
                // check if user exists
                const userExists = await Recruiter.findOne({ "email": email });
                if (userExists) {
                    return done(null, false, { message: "User already exists" })
                }
                const name = req.body.name
                // Create a new user with the user data provided
                const user = await Recruiter.create({ name, email, password });
                return done(null, user);
            } catch (error) {
                done(error);
            }
        }
    )
);

passport.use(
    "local-recruiter",
    new LocalStrategy(
        {
            usernameField: "email",
            passwordField: "password",
        },
        async (email, password, done) => {
            try {
                const user = await Recruiter.findOne({ email: email });
                if (!user) return done(null, false);
                const isMatch = await user.matchPassword(password);
                if (!isMatch)
                    return done(null, false);
                // if passwords match return user
                return done(null, user);
            } catch (error) {
                console.log(error)
                return done(error, false);
            }
        }
    )
);

passport.serializeUser((user, done) => {
    done(null, { id: user.id, type: user instanceof Recruiter ? 'recruiter' : 'user' })
});

passport.deserializeUser(async function (serialized, done) {
    const { id, type } = serialized
    try {
        let user
        if (type === 'user') {
            user = await User.findById(id).exec()
        } else if (type === 'recruiter') {
            user = await Recruiter.findById(id).exec()
        } else {
            return done(new Error('Invalid user type'), null)
        }
        done(null, user)
    } catch (error) {
        done(error, null)
    }
});

module.exports = passport