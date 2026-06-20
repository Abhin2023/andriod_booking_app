// TripFlow — Duffel API Service Wrapper
const Duffel = require('@duffel/api');

const duffel = new Duffel({
  token: process.env.DUFFEL_ACCESS_TOKEN,
  environment: process.env.DUFFEL_ENVIRONMENT || 'sandbox',
});

async function searchFlights({ origin, destination, departureDate, returnDate, passengers, cabinClass }) {
  try {
    const slices = [
      {
        origin,
        destination,
        departure_date: departureDate,
      },
    ];

    if (returnDate) {
      slices.push({
        origin: destination,
        destination: origin,
        departure_date: returnDate,
      });
    }

    const response = await duffel.offerRequests.create({
      slices,
      passengers: [{ type: 'adult' }].concat(
        Array(Math.max(0, passengers - 1)).fill({ type: 'adult' })
      ),
      cabin_class: cabinClass || 'economy',
    });

    return response.data;
  } catch (error) {
    console.error('Duffel search error:', error.response?.data || error.message);
    throw new Error(error.response?.data?.errors?.[0]?.title || 'Flight search failed');
  }
}

async function getOffer(offerId) {
  try {
    const response = await duffel.offers.get(offerId);
    return response.data;
  } catch (error) {
    console.error('Duffel offer error:', error.response?.data || error.message);
    throw new Error('Failed to get flight offer');
  }
}

async function createOrder({ offerId, passengers }) {
  try {
    const response = await duffel.orders.create({
      selected_offers: [offerId],
      passengers: passengers.map((p) => ({
        id: p.id,
        title: 'mr',
        phone_number: p.phone || '+1234567890',
        email: p.email,
        given_name: p.firstName,
        family_name: p.lastName,
        date_of_birth: p.dateOfBirth || '1990-01-01',
        gender: 'm',
      })),
      payments: [
        {
          type: 'balance',
          currency: 'USD',
          amount: '0',
        },
      ],
    });

    return {
      id: response.data.id,
      reference: response.data.id.slice(0, 8).toUpperCase(),
      status: 'confirmed',
      totalAmount: parseFloat(response.data.total_amount),
      currency: response.data.total_currency,
      createdAt: response.data.created_at,
    };
  } catch (error) {
    console.error('Duffel booking error:', error.response?.data || error.message);
    throw new Error('Flight booking failed');
  }
}

module.exports = { searchFlights, getOffer, createOrder };
