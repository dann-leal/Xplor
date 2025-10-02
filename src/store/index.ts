import { create } from 'zustand';
import { User, Event, AuthState, AppState } from '@/types';
import { authenticateUser, createUser, updateUser as updateMockUser, MockUser } from '@/utils/mockUsers';

interface AuthStore extends AuthState {
  login: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, name: string) => Promise<void>;
  logout: () => Promise<void>;
  updateUser: (user: Partial<User>) => void;
  setUser: (user: User | null) => void;
  setLoading: (loading: boolean) => void;
}

interface AppStore extends AppState {
  setEvents: (events: Event[]) => void;
  addToFavorites: (eventId: string) => void;
  removeFromFavorites: (eventId: string) => void;
  setSearchQuery: (query: string) => void;
  setSelectedGenres: (genres: string[]) => void;
  setSelectedCity: (city: string) => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  isLoading: false,
  isAuthenticated: false,
  
  login: async (email: string, password: string) => {
    set({ isLoading: true });
    try {
      const user = authenticateUser(email, password);
      if (user) {
        // Convert MockUser to User (remove password)
        const { password: _, ...userWithoutPassword } = user;
        set({ user: userWithoutPassword, isAuthenticated: true, isLoading: false });
      } else {
        set({ isLoading: false });
        throw new Error('Invalid email or password');
      }
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },
  
  signUp: async (email: string, password: string, name: string) => {
    set({ isLoading: true });
    try {
      const newUser = createUser(email, password, name);
      // Convert MockUser to User (remove password)
      const { password: _, ...userWithoutPassword } = newUser;
      set({ user: userWithoutPassword, isAuthenticated: true, isLoading: false });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },
  
  logout: async () => {
    set({ isLoading: true });
    try {
      // Mock logout - just clear the user state
      set({ user: null, isAuthenticated: false, isLoading: false });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },
  
  updateUser: (userData: Partial<User>) => {
    set((state) => {
      if (state.user) {
        const updatedUser = { ...state.user, ...userData };
        // Update the mock database
        updateMockUser(state.user.id, userData);
        return { user: updatedUser };
      }
      return state;
    });
  },
  
  setUser: (user: User | null) => {
    set({ user, isAuthenticated: !!user });
  },
  
  setLoading: (loading: boolean) => {
    set({ isLoading: loading });
  },
}));

export const useAppStore = create<AppStore>((set) => ({
  events: [],
  favorites: [],
  searchQuery: '',
  selectedGenres: [],
  selectedCity: '',
  
  setEvents: (events: Event[]) => set({ events }),
  
  addToFavorites: (eventId: string) => {
    set((state) => ({
      favorites: [...state.favorites, eventId],
    }));
  },
  
  removeFromFavorites: (eventId: string) => {
    set((state) => ({
      favorites: state.favorites.filter((id) => id !== eventId),
    }));
  },
  
  setSearchQuery: (query: string) => set({ searchQuery: query }),
  
  setSelectedGenres: (genres: string[]) => set({ selectedGenres: genres }),
  
  setSelectedCity: (city: string) => set({ selectedCity: city }),
}));

