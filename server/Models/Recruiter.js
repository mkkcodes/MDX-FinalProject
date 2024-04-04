const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')

//create recruiter schema
const recruiterSchema = new mongoose.Schema({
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
    location: String,
    description: String,
    image: {
        type: String,
        default: 'https://mdx-final-project.s3.eu-west-2.amazonaws.com/profile/unnamed.png'
    }
})

recruiterSchema.pre('save', async function (next) {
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

recruiterSchema.methods.matchPassword = async function (enteredPassword) {
    try {
        return await bcrypt.compare(enteredPassword, this.password);
    } catch (error) {
        throw new Error(error);
    }
}

const Recruiter = mongoose.model('Recruiter', recruiterSchema)

module.exports = Recruiter