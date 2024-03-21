const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const User = require('../Models/User');
const Recruiter = require('../Models/Recruiter');
const challenges = require('../Data/challenges');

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
                const user = await User.create({ name, email, password, challenges });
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
                if (!user) return done(null, false, { message: "Invalid email" });
                const isMatch = await user.matchPassword(password);
                if (!isMatch)
                    return done(null, false, { message: "Invalid email or password", status: 401 });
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
                    return done(null, false, { message: "Invalid email or password", status: 401 });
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
            done(null, { ...user._doc, id: user.id, type: 'user' })
        } else if (type === 'recruiter') {
            user = await Recruiter.findById(id).exec()
            done(null, { ...user._doc, id: user.id, type: 'recruiter' })
        } else {
            return done(new Error('Invalid user type'), null)
        }
    } catch (error) {
        done(error, null)
    }
});

// const JWTStrategy = require('passport-jwt').Strategy
// const ExtractJWT = require('passport-jwt').ExtractJwt

// passport.use(
//     new JWTStrategy(
//         {
//             secretOrKey: process.env.JWT_SECRET,
//             jwtFromRequest: ExtractJWT.fromAuthHeaderAsBearerToken()
//         },
//         async (token, done) => {
//             try {
//                 return done(null, token.user);
//             } catch (error) {
//                 done(error);
//             }
//         }
//     )
// );

module.exports = passport