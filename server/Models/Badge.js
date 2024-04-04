const mongoose = require('mongoose')
const badges = require('../data/badges')

//create badge schema
const badgeSchema = new mongoose.Schema({
    name: String,
    description: String,
    icon: String,
})

const Badge = mongoose.model('Badge', badgeSchema)

const insertBadges = async () => {
    const count = await Badge.countDocuments({});
    if (count === 0) {
        try {
            const insertedBadges = await Badge.insertMany(badges)
            console.log(insertedBadges)
        } catch (err) {
            console.log(err)
        }
    }
}

insertBadges()


module.exports = Badge