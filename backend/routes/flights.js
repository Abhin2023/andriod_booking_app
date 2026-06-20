// TripFlow — Flight Routes (Duffel API)
const express = require('express');
const router = express.Router();
const duffelService = require('../services/duffel');
const { verifyToken } = require('../middleware/auth');

// Search flights
router.post('/search', async (req, res, next) => {
  try {
    const { origin, destination, departureDate, returnDate, passengers, cabinClass } = req.body;

    if (!origin || !destination || !departureDate) {
      return res.status(400).json({
        error: { message: 'Origin, destination, and departure date are required', code: 'VALIDATION_ERROR' },
      });
    }

    const offers = await duffelService.searchFlights({
      origin,
      destination,
      departureDate,
      returnDate,
      passengers: passengers || 1,
      cabinClass: cabinClass || 'economy',
    });

    const formatted = offers.map((offer) => ({
      id: offer.id,
      amount: parseFloat(offer.total_amount),
      currency: offer.total_currency,
      slices: (offer.slices || []).map((slice) => ({
        id: slice.id,
        origin: {
          id: slice.origin?.id,
          iataCode: slice.origin?.iata_code,
          name: slice.origin?.name,
          city: slice.origin?.city_name,
          country: slice.origin?.country_name,
          timeZone: slice.origin?.timezone_utc,
          latitude: slice.origin?.latitude,
          longitude: slice.origin?.longitude,
        },
        destination: {
          id: slice.destination?.id,
          iataCode: slice.destination?.iata_code,
          name: slice.destination?.name,
          city: slice.destination?.city_name,
          country: slice.destination?.country_name,
          timeZone: slice.destination?.timezone_utc,
          latitude: slice.destination?.latitude,
          longitude: slice.destination?.longitude,
        },
        departureDateTime: slice.departing_at,
        arrivalDateTime: slice.arriving_at,
        duration: slice.duration,
        segments: (slice.segments || []).map((seg) => ({
          id: seg.id,
          origin: seg.origin,
          destination: seg.destination,
          departureDateTime: seg.departing_at,
          arrivalDateTime: seg.arriving_at,
          duration: seg.duration,
          marketingCarrier: seg.marketing_carrier,
          operatingCarrier: seg.operating_carrier,
          flightNumber: seg.flight_number,
          aircraft: seg.aircraft?.name,
        })),
      })),
      airlines: (offer.owner || []).map((owner) => ({
        id: owner.id,
        iataCode: owner.iata_code,
        name: owner.name,
        logoUrl: owner.logo_symbol_url,
      })),
      duration: offer.total_duration,
      stops: offer.slices?.[0]?.segments?.length - 1 || 0,
      departureDate: offer.slices?.[0]?.departing_at,
      arrivalDate: offer.slices?.[offer.slices.length - 1]?.arriving_at,
    }));

    res.json(formatted);
  } catch (error) {
    next(error);
  }
});

// Get specific offer
router.get('/offers/:id', async (req, res, next) => {
  try {
    const offer = await duffelService.getOffer(req.params.id);
    res.json(offer);
  } catch (error) {
    next(error);
  }
});

// Book flight (create order)
router.post('/book', verifyToken, async (req, res, next) => {
  try {
    const { offerId, passengers } = req.body;

    if (!offerId || !passengers) {
      return res.status(400).json({
        error: { message: 'Offer ID and passengers are required', code: 'VALIDATION_ERROR' },
      });
    }

    const booking = await duffelService.createOrder({ offerId, passengers });
    res.json(booking);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
