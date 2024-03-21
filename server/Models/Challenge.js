const mongoose = require('mongoose')

//create challenge schema
const challengeSchema = new mongoose.Schema({
    userID: {
        type: mongoose.Schema.Types.ObjectId,
        required: [true, 'User ID is required']
    },
    challenges: [
        {
            challengeID: mongoose.Schema.Types.ObjectId,
            name: String,
            description: String,
            progressStatus: {
                type: Number,
                default: 0
            },
            completionDate: {
                type: Date,
                default: 0
            },
            rewardBadgeID: mongoose.Schema.Types.ObjectId,
        }
    ]
})

const Challenge = mongoose.model('Challenge', challengeSchema)

module.exports = Challenge