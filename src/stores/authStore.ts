// TripFlow — Auth Store (Zustand)
import { create } from 'zustand';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
  User,
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from '../services/firebase';

interface UserProfile {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  createdAt?: string;
}

interface AuthState {
  user: UserProfile | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  isGuest: boolean;
  error: string | null;

  // Actions
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  continueAsGuest: () => void;
  clearError: () => void;
  initialize: () => () => void;
}

const mapUser = (user: User): UserProfile => ({
  uid: user.uid,
  email: user.email,
  displayName: user.displayName,
  photoURL: user.photoURL,
});

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  isLoading: true,
  isAuthenticated: false,
  isGuest: false,
  error: null,

  login: async (email: string, password: string) => {
    try {
      set({ isLoading: true, error: null });
      const credential = await signInWithEmailAndPassword(auth, email, password);
      set({
        user: mapUser(credential.user),
        isAuthenticated: true,
        isGuest: false,
        isLoading: false,
      });
    } catch (error: any) {
      const message = getErrorMessage(error.code);
      set({ error: message, isLoading: false });
      throw new Error(message);
    }
  },

  signup: async (name: string, email: string, password: string) => {
    try {
      set({ isLoading: true, error: null });
      const credential = await createUserWithEmailAndPassword(auth, email, password);

      // Update display name
      await updateProfile(credential.user, { displayName: name });

      // Create user profile in Firestore
      await setDoc(doc(db, 'users', credential.user.uid), {
        uid: credential.user.uid,
        email,
        displayName: name,
        createdAt: new Date().toISOString(),
        preferences: {
          currency: 'USD',
          notifications: true,
        },
      });

      set({
        user: { ...mapUser(credential.user), displayName: name },
        isAuthenticated: true,
        isGuest: false,
        isLoading: false,
      });
    } catch (error: any) {
      const message = getErrorMessage(error.code);
      set({ error: message, isLoading: false });
      throw new Error(message);
    }
  },

  logout: async () => {
    try {
      await signOut(auth);
      set({
        user: null,
        isAuthenticated: false,
        isGuest: false,
        error: null,
      });
    } catch (error: any) {
      set({ error: 'Failed to sign out' });
    }
  },

  continueAsGuest: () => {
    set({
      user: null,
      isAuthenticated: false,
      isGuest: true,
      isLoading: false,
      error: null,
    });
  },

  clearError: () => set({ error: null }),

  initialize: () => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        set({
          user: mapUser(user),
          isAuthenticated: true,
          isGuest: false,
          isLoading: false,
        });
      } else {
        set({
          user: null,
          isAuthenticated: false,
          isLoading: false,
        });
      }
    });
    return unsubscribe;
  },
}));

function getErrorMessage(code: string): string {
  switch (code) {
    case 'auth/email-already-in-use':
      return 'This email is already registered. Try logging in.';
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/user-not-found':
      return 'No account found with this email.';
    case 'auth/wrong-password':
      return 'Incorrect password. Please try again.';
    case 'auth/weak-password':
      return 'Password must be at least 6 characters.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Please try again later.';
    case 'auth/invalid-credential':
      return 'Invalid email or password. Please check and try again.';
    default:
      return 'Something went wrong. Please try again.';
  }
}
