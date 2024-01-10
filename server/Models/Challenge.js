const mongoose = require('mongoose')

//create challenge schema
const challengeSchema = new mongoose.Schema({
    name: String,
    description: String,
    type: String,
    rewardPoints: String,
})

const Challenge = mongoose.model('Challenge', challengeSchema)

module.exports = Challenge