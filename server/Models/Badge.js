const mongoose = require('mongoose')

//create badge schema
const badgeSchema = new mongoose.Schema({
    name: String,
    description: String,
    criteria: String,
    icon: String,
})

const Badge = mongoose.model('Badge', badgeSchema)

module.exports = Badge