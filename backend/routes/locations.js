// TripFlow — Location Search Routes
const express = require('express');
const router = express.Router();
const kiwiService = require('../services/kiwi');

// Search airports / cities
router.get('/search', async (req, res, next) => {
  try {
    const { query } = req.query;

    if (!query || query.length < 2) {
      return res.status(400).json({
        error: { message: 'Query must be at least 2 characters', code: 'VALIDATION_ERROR' },
      });
    }

    const locations = await kiwiService.searchLocations(query);
    res.json(locations);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
