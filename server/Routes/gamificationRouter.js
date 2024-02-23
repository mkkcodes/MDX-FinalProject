const app = require('express')
const router = app.Router()
const Badge = require('../Models/Badge')
const Challenge = require('../Models/Challenge')
const { copy } = require('./userRouter')

//GET route to get all the badges
router.get('/badges', async (req, res) => {
    res.json({
        message: 'Secure User',
        user: req.user,
        token: req.query.secret_token
    })
})

//GET route to get all the challenges
router.get('/challenges', async (req, res) => {
    const challenges = await Challenge.find()
    res.status(200).json(challenges)
})

//GET route to get a single badge
router.get('/badges/:badgeId', async (req, res) => {
    const { badgeId } = req.params
    try {
        const badge = await Badge.findById(badgeId)
        if (!badge) {
            return res.status(404).json({ message: 'Badge not found' })
        }
        res.status(200).json(badge)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
})

//GET route to get a single challenge
router.get('/challenges/:challengeId', async (req, res) => {
    const { challengeId } = req.params
    try {
        const challenge = await Challenge.findById(challengeId)
        if (!challenge) {
            return res.status(404).json({ message: 'Challenge not found' })
        }
        res.status(200).json(challenge)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
})

module.exports = router