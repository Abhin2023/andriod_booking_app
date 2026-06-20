# TripFlow — Detailed Implementation Plan

## Current Status Analysis

### ✅ COMPLETED (Phase 1 - Foundation & Auth)
- Project initialization with Expo + TypeScript
- Expo Router configured with file-based navigation
- Theme system (Aurora): colors, typography, spacing, shadows, glassmorphism
- Base UI components: GlassCard, GradientButton, AnimatedInput
- Auth screens: Login, Signup with animations
- Firebase configuration with Auth + Firestore
- Zustand auth store with login, signup, logout, guest mode
- Root layout with font loading, auth state management
- Custom glassmorphic bottom tab bar
- Auth layout with stack navigation

### ❌ PENDING - Phase 1 Remaining
- Home/Explore screen (app/(tabs)/index.tsx) - currently placeholder

### ❌ PENDING - Phase 2 (Flight Booking)
- Backend Node.js API server with Duffel integration
- Flight Search screen (app/(tabs)/flights.tsx)
- Flight Results screen (app/flights/results.tsx) with swipe cards
- Flight Details screen (app/flights/details.tsx)
- API service layer (src/services/travel.ts)

### ❌ PENDING - Phase 3 (Hotel Booking)
- Hotel Search screen (app/(tabs)/hotels.tsx)
- Hotel Results screen (app/hotels/results.tsx) with card stack
- Hotel Details screen (app/hotels/details.tsx)
- Kiwi Tequila API integration in backend

### ❌ PENDING - Phase 4 (Profile, Bookings & Polish)
- My Bookings screen (app/(tabs)/bookings.tsx)
- Profile screen (app/(tabs)/profile.tsx)
- Booking Confirmation screen (app/booking/confirm.tsx)
- Shared components: DestinationCard, FlightCard, HotelCard, PriceTag, SearchChip, TimelineStep, StarRating, EmptyState, SkeletonLoader

---

## Step-by-Step Implementation Order

### Step 1: Complete Home/Explore Screen
**File**: `app/(tabs)/index.tsx`
- Animated greeting with time-of-day
- Smart search bar (glassmorphic)
- Quick search chips
- Trending destinations carousel
- Recent searches
- Special deals cards

### Step 2: Create Shared Components
**Files**: `src/components/`
- DestinationCard.tsx - Trending destination with parallax
- FlightCard.tsx - Swipeable flight offer card
- HotelCard.tsx - Swipeable hotel offer card
- PriceTag.tsx - Animated price display
- SearchChip.tsx - Quick search suggestion chip
- TimelineStep.tsx - Flight itinerary timeline
- StarRating.tsx - Visual star rating
- EmptyState.tsx - Beautiful empty state with Lottie
- SkeletonLoader.tsx - Shimmer loading placeholders

### Step 3: Flight Search Screen
**File**: `app/(tabs)/flights.tsx`
- Origin/Destination selector with airport autocomplete
- Date picker (calendar with price overlay)
- Passenger count selector
- Class selector
- Search button with loading

### Step 4: Backend API Server
**Directory**: `backend/`
- server.js - Express with CORS, rate limiting, helmet
- routes/flights.js - Duffel API endpoints
- routes/hotels.js - Kiwi Tequila API endpoints
- middleware/auth.js - Firebase token verification
- services/duffel.js - Duffel SDK wrapper
- services/kiwi.js - Kiwi Tequila API wrapper

### Step 5: API Service Layer
**File**: `src/services/travel.ts`
- Flight search, offers, booking calls
- Hotel search, details, booking calls
- Location/airport search calls

### Step 6: Flight Results Screen
**File**: `app/flights/results.tsx`
- Swipe-to-compare cards (left=skip, right=shortlist)
- Filter pills (stops, airlines, time, price)
- Sort options
- Animated price comparison bar

### Step 7: Flight Details Screen
**File**: `app/flights/details.tsx`
- Full itinerary timeline
- Fare breakdown
- Baggage info
- Seat map preview
- Book CTA

### Step 8: Hotel Search Screen
**File**: `app/(tabs)/hotels.tsx`
- City/destination autocomplete
- Check-in/Check-out date range picker
- Guests & rooms selector
- Search with animated transition

### Step 9: Hotel Results Screen
**File**: `app/hotels/results.tsx`
- Card stack with swipeable hotel cards
- Filter: price range, star rating, amenities
- Map view toggle

### Step 10: Hotel Details Screen
**File**: `app/hotels/details.tsx`
- Image gallery carousel
- Rating & reviews
- Room type cards with pricing
- Amenities grid
- Location map
- Book Room CTA

### Step 11: My Bookings Screen
**File**: `app/(tabs)/bookings.tsx`
- Upcoming trips with countdown
- Past trips collapsible
- Status badges
- Quick actions (cancel, modify, share)

### Step 12: Profile Screen
**File**: `app/(tabs)/profile.tsx`
- User avatar + name
- Saved payment methods (placeholder)
- Travel preferences
- Notification settings
- Theme toggle
- Logout button

### Step 13: Booking Confirmation Screen
**File**: `app/booking/confirm.tsx`
- Animated success checkmark (Lottie)
- Booking reference
- Trip summary card
- Add to Calendar
- Share Itinerary
- Confetti animation

---

## Dependencies to Add

### Mobile App
```bash
expo install lottie-react-native react-native-maps date-fns
npm install @react-native-async-storage/async-storage # already there
```

### Backend
```bash
cd backend
npm init -y
npm install express @duffel/api axios firebase-admin cors helmet express-rate-limit dotenv
npm install -D typescript @types/node @types/express @types/cors tsx
```

---

## Environment Variables Needed

### Mobile (.env)
```
EXPO_PUBLIC_FIREBASE_API_KEY=
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=
EXPO_PUBLIC_FIREBASE_PROJECT_ID=
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
EXPO_PUBLIC_FIREBASE_APP_ID=
EXPO_PUBLIC_API_URL=http://localhost:3000/api
```

### Backend (.env)
```
PORT=3000
FIREBASE_PROJECT_ID=
FIREBASE_CLIENT_EMAIL=
FIREBASE_PRIVATE_KEY=
DUFFEL_ACCESS_TOKEN=
DUFFEL_ENVIRONMENT=sandbox
KIWI_API_KEY=
KIWI_API_SECRET=
```

---

## Verification Checklist

- [ ] TypeScript compiles: `npx tsc --noEmit`
- [ ] Expo starts: `npm start`
- [ ] Auth flow works: signup → login → home → logout
- [ ] Flight search returns results
- [ ] Hotel search returns results
- [ ] Booking flow completes
- [ ] Android build works: `eas build --platform android --profile preview`