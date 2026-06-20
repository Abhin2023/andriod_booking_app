// TripFlow — TypeScript Types
export interface UserProfile {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  createdAt?: string;
  preferences?: {
    currency: string;
    notifications: boolean;
  };
}

export interface Airport {
  id: string;
  iataCode: string;
  name: string;
  city: string;
  country: string;
  timeZone: string;
  latitude: number;
  longitude: number;
}

export interface FlightOffer {
  id: string;
  amount: number;
  currency: string;
  slices: FlightSlice[];
  airlines: Airline[];
  duration: number;
  stops: number;
  departureDate: string;
  arrivalDate: string;
}

export interface FlightSlice {
  id: string;
  origin: Airport;
  destination: Airport;
  departureDateTime: string;
  arrivalDateTime: string;
  duration: number;
  segments: FlightSegment[];
}

export interface FlightSegment {
  id: string;
  origin: Airport;
  destination: Airport;
  departureDateTime: string;
  arrivalDateTime: string;
  duration: number;
  marketingCarrier: Airline;
  operatingCarrier: Airline;
  flightNumber: string;
  aircraft: string;
}

export interface Airline {
  id: string;
  iataCode: string;
  name: string;
  logoUrl: string;
}

export interface Hotel {
  id: string;
  name: string;
  starRating: number;
  address: string;
  city: string;
  country: string;
  latitude: number;
  longitude: number;
  images: string[];
  amenities: string[];
  pricePerNight: number;
  currency: string;
  rating: number;
  reviewCount: number;
  rooms: Room[];
}

export interface Room {
  id: string;
  name: string;
  description: string;
  pricePerNight: number;
  currency: string;
  capacity: number;
  amenities: string[];
  available: boolean;
}

export interface Booking {
  id: string;
  type: 'flight' | 'hotel' | 'combined';
  status: 'confirmed' | 'pending' | 'cancelled';
  reference: string;
  createdAt: string;
  totalAmount: number;
  currency: string;
  flightDetails?: FlightOffer;
  hotelDetails?: Hotel;
  passengers?: Passenger[];
}

export interface Passenger {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  dateOfBirth?: string;
  passportNumber?: string;
  nationality?: string;
}

export interface SearchParams {
  origin?: string;
  destination?: string;
  departureDate?: string;
  returnDate?: string;
  passengers?: number;
  cabinClass?: 'economy' | 'premium_economy' | 'business' | 'first';
}

export interface HotelSearchParams {
  location: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  rooms: number;
}