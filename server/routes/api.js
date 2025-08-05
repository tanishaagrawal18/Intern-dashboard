const express = require('express');
const router = express.Router();
const internsData = require('../data/interns.json');

// Get all intern data
router.get('/interns', (req, res) => {
    // For a single intern dashboard, we'll return a specific intern (e.g., the first one)
    // and the full list for the leaderboard
    const internDetails = internsData[0]; // Assuming Tanisha is the logged-in user
    res.json({
        internDetails: internDetails,
        leaderboard: internsData.sort((a, b) => b.totalDonations - a.totalDonations)
    });
});

module.exports = router;