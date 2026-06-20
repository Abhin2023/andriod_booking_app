// TripFlow — Hotel Routes (Kiwi Tequila API)
const express = require('express');
const router = express.Router();
const kiwiService = require('../services/kiwi');
const { verifyToken } = require('../middleware/auth');

// Search hotels
router.get('/search', async (req, res, next) => {
  try {
    const { location, checkIn, checkOut, guests, rooms } = req.query;

    if (!location || !checkIn || !checkOut) {
      return res.status(400).json({
        error: { message: 'Location, check-in, and check-out dates are required', code: 'VALIDATION_ERROR' },
      });
    }

    const hotels = await kiwiService.searchHotels({
      location,
      checkIn,
      checkOut,
      guests: parseInt(guests) || 2,
      rooms: parseInt(rooms) || 1,
    });

    res.json(hotels);
  } catch (error) {
    next(error);
  }
});

// Get hotel details
router.get('/:id', async (req, res, next) => {
  try {
    const hotel = await kiwiService.getHotelDetails(req.params.id);
    res.json(hotel);
  } catch (error) {
    next(error);
  }
});

// Book hotel
router.post('/book', verifyToken, async (req, res, next) => {
  try {
    const { hotelId, roomId, checkIn, checkOut, guests } = req.body;

    if (!hotelId || !roomId || !checkIn || !checkOut) {
      return res.status(400).json({
        error: { message: 'Hotel ID, room ID, check-in, and check-out dates are required', code: 'VALIDATION_ERROR' },
      });
    }

    const booking = await kiwiService.bookHotel({
      hotelId,
      roomId,
      checkIn,
      checkOut,
      guests: guests || 1,
    });

    res.json(booking);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
