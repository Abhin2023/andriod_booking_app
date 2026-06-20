// TripFlow — Kiwi Tequila API Service Wrapper
const axios = require('axios');

const KIWI_BASE_URL = 'https://api.tequila.kiwi.com';
const kiwiClient = axios.create({
  baseURL: KIWI_BASE_URL,
  headers: {
    'apikey': process.env.KIWI_API_KEY,
  },
  timeout: 15000,
});

async function searchHotels({ location, checkIn, checkOut, guests, rooms }) {
  try {
    const response = await kiwiClient.get('/v2/hotels/search', {
      params: {
        city_name: location,
        checkin_date: checkIn,
        checkout_date: checkOut,
        adults: guests,
        rooms: rooms,
        currency: 'USD',
      },
    });

    const data = response.data;
    return (data.results || data.hotels || []).map((hotel) => ({
      id: hotel.id || hotel.hotel_id,
      name: hotel.name || hotel.hotel_name,
      starRating: hotel.stars || hotel.rating || 0,
      address: hotel.address || '',
      city: hotel.city || location,
      country: hotel.country || '',
      latitude: hotel.latitude || 0,
      longitude: hotel.longitude || 0,
      images: hotel.images || [],
      amenities: hotel.amenities || [],
      pricePerNight: parseFloat(hotel.price || hotel.min_price || 0),
      currency: 'USD',
      rating: parseFloat(hotel.review_score || hotel.rating || 0),
      reviewCount: hotel.review_count || 0,
      rooms: (hotel.rooms || []).map((room) => ({
        id: room.id || room.room_id,
        name: room.name || room.room_type,
        description: room.description || '',
        pricePerNight: parseFloat(room.price || 0),
        currency: 'USD',
        capacity: room.capacity || 2,
        amenities: room.amenities || [],
        available: room.available !== false,
      })),
    }));
  } catch (error) {
    console.error('Kiwi hotel search error:', error.response?.data || error.message);
    throw new Error('Hotel search failed');
  }
}

async function getHotelDetails(hotelId) {
  try {
    const response = await kiwiClient.get('/v2/hotels/detail', {
      params: { hotel_id: hotelId },
    });

    const hotel = response.data;
    return {
      id: hotel.id || hotel.hotel_id,
      name: hotel.name || hotel.hotel_name,
      starRating: hotel.stars || 0,
      address: hotel.address || '',
      city: hotel.city || '',
      country: hotel.country || '',
      latitude: hotel.latitude || 0,
      longitude: hotel.longitude || 0,
      images: hotel.images || [],
      amenities: hotel.amenities || [],
      pricePerNight: parseFloat(hotel.min_price || 0),
      currency: 'USD',
      rating: parseFloat(hotel.review_score || 0),
      reviewCount: hotel.review_count || 0,
      rooms: (hotel.rooms || []).map((room) => ({
        id: room.id || room.room_id,
        name: room.name || room.room_type,
        description: room.description || '',
        pricePerNight: parseFloat(room.price || 0),
        currency: 'USD',
        capacity: room.capacity || 2,
        amenities: room.amenities || [],
        available: room.available !== false,
      })),
    };
  } catch (error) {
    console.error('Kiwi hotel detail error:', error.response?.data || error.message);
    throw new Error('Failed to get hotel details');
  }
}

async function bookHotel({ hotelId, roomId, checkIn, checkOut, guests }) {
  try {
    const response = await kiwiClient.post('/v2/hotels/book', {
      hotel_id: hotelId,
      room_id: roomId,
      checkin_date: checkIn,
      checkout_date: checkOut,
      adults: guests,
    });

    return {
      id: response.data.id || response.data.booking_id,
      reference: (response.data.id || response.data.booking_id || '').toString().slice(0, 8).toUpperCase(),
      status: 'confirmed',
      totalAmount: parseFloat(response.data.total_price || 0),
      currency: 'USD',
      createdAt: new Date().toISOString(),
    };
  } catch (error) {
    console.error('Kiwi hotel booking error:', error.response?.data || error.message);
    throw new Error('Hotel booking failed');
  }
}

async function searchLocations(query) {
  try {
    const response = await kiwiClient.get('/locations/query', {
      params: {
        term: query,
        location_types: ['city', 'airport'],
        limit: 10,
      },
    });

    return response.data.locations.map((loc) => ({
      id: loc.id,
      iataCode: loc.code || loc.iata,
      name: loc.name,
      city: loc.city?.name || loc.name,
      country: loc.country?.name || '',
      timeZone: loc.timezone || '',
      latitude: loc.location?.lat || 0,
      longitude: loc.location?.lon || 0,
    }));
  } catch (error) {
    console.error('Kiwi location search error:', error.response?.data || error.message);
    throw new Error('Location search failed');
  }
}

module.exports = { searchHotels, getHotelDetails, bookHotel, searchLocations };
