// TripFlow — Travel API Service
import { api } from './api';
import type {
  FlightOffer,
  Hotel,
  SearchParams,
  HotelSearchParams,
  Airport,
  Booking,
  Passenger,
} from '../types';

export const travelService = {
  // ===== Flights =====
  searchAirports: async (query: string): Promise<Airport[]> => {
    return api.get<Airport[]>('/locations/search', { query });
  },

  searchFlights: async (params: SearchParams): Promise<FlightOffer[]> => {
    return api.post<FlightOffer[]>('/flights/search', params);
  },

  getFlightOffer: async (id: string): Promise<FlightOffer> => {
    return api.get<FlightOffer>(`/flights/offers/${id}`);
  },

  bookFlight: async (offerId: string, passengers: Passenger[]): Promise<Booking> => {
    return api.post<Booking>('/flights/book', { offerId, passengers });
  },

  // ===== Hotels =====
  searchHotels: async (params: HotelSearchParams): Promise<Hotel[]> => {
    return api.get<Hotel[]>('/hotels/search', params as unknown as Record<string, unknown>);
  },

  getHotelDetails: async (id: string): Promise<Hotel> => {
    return api.get<Hotel>(`/hotels/${id}`);
  },

  bookHotel: async (
    hotelId: string,
    roomId: string,
    checkIn: string,
    checkOut: string,
    guests: number
  ): Promise<Booking> => {
    return api.post<Booking>('/hotels/book', {
      hotelId,
      roomId,
      checkIn,
      checkOut,
      guests,
    });
  },
};
