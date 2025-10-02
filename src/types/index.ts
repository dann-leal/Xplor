export interface User {
  id: string;
  email: string;
  name: string;
  city?: string;
  neighborhood?: string;
  favoriteGenres: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: Date;
  time: string;
  location: string;
  address: string;
  city: string;
  posterImage: string;
  genres: string[];
  attendees: string[];
  maxAttendees?: number;
  price?: number;
  organizer: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthState {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
}

export interface AppState {
  events: Event[];
  favorites: string[];
  searchQuery: string;
  selectedGenres: string[];
  selectedCity: string;
}

export type RootStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  SignUp: undefined;
  Login: undefined;
  Main: undefined;
  EventDetails: { eventId: string };
};

export type MainTabParamList = {
  Discover: undefined;
  Search: undefined;
  Favorites: undefined;
  Profile: undefined;
};

export type OnboardingStackParamList = {
  SignUpStep: undefined;
  AddressStep: undefined;
  GenreStep: undefined;
};

