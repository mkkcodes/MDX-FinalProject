const mongoose = require('mongoose')
const bcrypt = require('bcryptjs');

//create appliedJobs schema
const appliedJobsSchema = new mongoose.Schema({
    jobID: mongoose.Schema.Types.ObjectId,
    jobTitle: String,
    description: String,
    recruiterID: mongoose.Schema.Types.ObjectId,
    recruiterName: String,
    location: String,
    tags: [String],
    salary: String,
    status: String,
    message: String,
})

//create challenge schema
const challengeSchema = new mongoose.Schema({
    challengeID: mongoose.Schema.Types.ObjectId,
    name: String,
    description: String,
    progressStatus: {
        type: Number,
        default: 0
    },
    processGoal: Number,
    completionDate: {
        type: Date,
        default: 0
    },
    rewardBadgeID: mongoose.Schema.Types.ObjectId,
})

//create badge schema
const badgeSchema = new mongoose.Schema({
    badgeID: mongoose.Schema.Types.ObjectId,
    name: String,
    description: String,
    icon: String,
    dateEarned: Date,
})

//create resume schema
const resumeSchema = new mongoose.Schema({
    resumeFile: String,
    resumeName: String,
    dateUploaded: {
        type: Date,
        default: Date.now
    },
})

//create notification schema
const notificationSchema = new mongoose.Schema({
    title: String,
    message: String,
    notiType: String,
    date: {
        type: Date,
        default: Date.now
    },
    isNotOpened: {
        type: Boolean,
        default: true
    }
})

//create user schema
const userSchema = new mongoose.Schema({
    name: String,
    email: {
        type: String,
        required: [true, 'Email is required']
    },
    password: {
        type: String,
        required: [true, 'Password is required']
    },
    phone: String,
    image: {
        type: String,
        default: 'https://mdx-final-project.s3.eu-west-2.amazonaws.com/profile/unnamed.png'
    },
    skills: [String],
    rewardPoints: {
        type: Number,
        default: 0
    },
    hearts: {
        type: Number,
        default: 3
    },
    appliedJobs: [appliedJobsSchema],
    challenges: [challengeSchema],
    badges: [badgeSchema],
    resumes: [resumeSchema],
    notifications: [notificationSchema],
})


userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) return next();
    try {
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(this.password, salt);
        this.password = hashedPassword;
        next();
    } catch (error) {
        next(error);
    }
})

userSchema.methods.matchPassword = async function (enteredPassword) {
    try {
        return await bcrypt.compare(enteredPassword, this.password);
    } catch (error) {
        throw new Error(error);
    }
};

const User = mongoose.model('User', userSchema)

module.exports = User