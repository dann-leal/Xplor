import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  ScrollView, 
  TextInput, 
  Alert,
  Image,
  Dimensions
} from 'react-native';

const { width } = Dimensions.get('window');

// SVG Icon Components
const DiscoverIcon = ({ isActive, size = 24 }) => (
  <View style={{ width: size, height: size }}>
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path 
        d="M12 2L13.09 8.26L22 9L13.09 9.74L12 16L10.91 9.74L2 9L10.91 8.26L12 2Z" 
        fill={isActive ? "#FF6B35" : "#949494"}
        stroke={isActive ? "#FF6B35" : "#949494"}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </View>
);

const FavoritesIcon = ({ isActive, size = 24 }) => (
  <View style={{ width: size, height: size }}>
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path 
        d="M20.84 4.61C20.3292 4.099 19.7228 3.69364 19.0554 3.41708C18.3879 3.14052 17.6725 2.99817 16.95 2.99817C16.2275 2.99817 15.5121 3.14052 14.8446 3.41708C14.1772 3.69364 13.5708 4.099 13.06 4.61L12 5.67L10.94 4.61C9.9083 3.5783 8.50903 2.9987 7.05 2.9987C5.59096 2.9987 4.19169 3.5783 3.16 4.61C2.1283 5.6417 1.5487 7.04097 1.5487 8.5C1.5487 9.95903 2.1283 11.3583 3.16 12.39L12 21.23L20.84 12.39C21.351 11.8792 21.7563 11.2728 22.0329 10.6053C22.3095 9.93789 22.4518 9.22248 22.4518 8.5C22.4518 7.77752 22.3095 7.06211 22.0329 6.39467C21.7563 5.72723 21.351 5.1208 20.84 4.61Z" 
        fill={isActive ? "#FF6B35" : "none"}
        stroke={isActive ? "#FF6B35" : "#949494"}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </View>
);

const SearchIcon = ({ isActive, size = 24 }) => (
  <View style={{ width: size, height: size }}>
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle 
        cx="11" 
        cy="11" 
        r="8" 
        fill="none"
        stroke={isActive ? "#FF6B35" : "#949494"}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path 
        d="m21 21-4.35-4.35" 
        fill="none"
        stroke={isActive ? "#FF6B35" : "#949494"}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </View>
);

const ProfileIcon = ({ isActive, size = 24 }) => (
  <View style={{ width: size, height: size }}>
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path 
        d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" 
        fill="none"
        stroke={isActive ? "#FF6B35" : "#949494"}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle 
        cx="12" 
        cy="7" 
        r="4" 
        fill="none"
        stroke={isActive ? "#FF6B35" : "#949494"}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </View>
);

// Tab Icon Component
const TabIcon = ({ name, isActive, label }) => {
  const getIcon = () => {
    switch (name) {
      case 'discover':
        return <DiscoverIcon isActive={isActive} size={24} />;
      case 'search':
        return <SearchIcon isActive={isActive} size={24} />;
      case 'favorites':
        return <FavoritesIcon isActive={isActive} size={24} />;
      case 'profile':
        return <ProfileIcon isActive={isActive} size={24} />;
      default:
        return <DiscoverIcon isActive={isActive} size={24} />;
    }
  };

  return (
    <View style={styles.tabIconContainer}>
      {getIcon()}
      <Text style={[styles.tabLabel, isActive && styles.activeTabLabel]}>{label}</Text>
    </View>
  );
};

// Mock data
const mockUsers = [
  { email: 'demo@xplor.com', password: 'demo123', name: 'Demo User', city: 'Mexico City', genres: ['Electronic', 'House'] },
  { email: 'music@xplor.com', password: 'music123', name: 'Music Lover', city: 'Guadalajara', genres: ['Rock', 'Alternative'] },
  { email: 'party@xplor.com', password: 'party123', name: 'Party Enthusiast', city: 'Monterrey', genres: ['Hip Hop', 'Funk'] },
];

const mockEvents = [
  {
    id: '1',
    title: 'Electronic Dreams Festival',
    description: 'A night of electronic music featuring the best DJs from around the world. Experience the future of sound.',
    date: 'Feb 15, 2024',
    time: '22:00',
    location: 'Club Neon',
    city: 'Mexico City',
    genres: ['Electronic', 'House', 'Techno'],
    price: 25,
    attendees: 150,
    posterImage: 'https://images.unsplash.com/photo-1571266028243-d220c64a7b0b?w=400',
  },
  {
    id: '2',
    title: 'Funk & Soul Night',
    description: 'Get ready to groove with the best funk and soul music. Live bands and DJs spinning classic hits.',
    date: 'Feb 18, 2024',
    time: '20:00',
    location: 'The Groove Bar',
    city: 'Mexico City',
    genres: ['Funk', 'Soul', 'R&B'],
    price: 15,
    attendees: 80,
    posterImage: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400',
  },
  {
    id: '3',
    title: 'Hip Hop Underground',
    description: 'Underground hip hop showcase featuring local and international artists. Raw beats and powerful lyrics.',
    date: 'Feb 22, 2024',
    time: '21:00',
    location: 'Underground Venue',
    city: 'Mexico City',
    genres: ['Hip Hop', 'Rap', 'Underground'],
    price: 20,
    attendees: 200,
    posterImage: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400',
  },
  {
    id: '4',
    title: 'Rock Revolution',
    description: 'A night of rock music spanning decades. From classic rock to modern alternative, experience the power of rock.',
    date: 'Feb 25, 2024',
    time: '19:30',
    location: 'Rock Arena',
    city: 'Mexico City',
    genres: ['Rock', 'Alternative', 'Indie'],
    price: 30,
    attendees: 300,
    posterImage: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400',
  },
];

const musicGenres = ['Electronic', 'House', 'Techno', 'Funk', 'Soul', 'R&B', 'Hip Hop', 'Rap', 'Rock', 'Alternative', 'Indie', 'Jazz', 'Blues'];

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('discover');
  const [user, setUser] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenres, setSelectedGenres] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);

  const handleLogin = () => {
    const foundUser = mockUsers.find(u => u.email === email && u.password === password);
    if (foundUser) {
      setUser(foundUser);
      setCurrentScreen('discover');
    } else {
      Alert.alert('Error', 'Invalid email or password');
    }
  };

  const handleDemoLogin = () => {
    setUser(mockUsers[0]);
    setCurrentScreen('discover');
  };

  const toggleFavorite = (eventId) => {
    setFavorites(prev => 
      prev.includes(eventId) 
        ? prev.filter(id => id !== eventId)
        : [...prev, eventId]
    );
  };

  const toggleGenre = (genre) => {
    setSelectedGenres(prev =>
      prev.includes(genre)
        ? prev.filter(g => g !== genre)
        : [...prev, genre]
    );
  };

  const filteredEvents = mockEvents.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesGenres = selectedGenres.length === 0 || 
                         selectedGenres.some(genre => event.genres.includes(genre));
    return matchesSearch && matchesGenres;
  });

  const favoriteEvents = mockEvents.filter(event => favorites.includes(event.id));

  // Login Screen
  if (currentScreen === 'login') {
    return (
      <View style={styles.container}>
        <View style={styles.loginContainer}>
          <Text style={styles.title}>Xplor</Text>
          <Text style={styles.subtitle}>Music Event Explorer</Text>
          
          <View style={styles.form}>
            <TextInput
              style={styles.input}
              placeholder="Email"
              placeholderTextColor="#8E8E93"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
            />
            <TextInput
              style={styles.input}
              placeholder="Password"
              placeholderTextColor="#8E8E93"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
            
            <TouchableOpacity style={styles.button} onPress={handleLogin}>
              <Text style={styles.buttonText}>Sign In</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={[styles.button, styles.demoButton]} onPress={handleDemoLogin}>
              <Text style={styles.buttonText}>Demo Login</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.demoInfo}>
            <Text style={styles.demoText}>Demo Accounts:</Text>
            <Text style={styles.demoText}>demo@xplor.com / demo123</Text>
            <Text style={styles.demoText}>music@xplor.com / music123</Text>
            <Text style={styles.demoText}>party@xplor.com / party123</Text>
          </View>
        </View>
      </View>
    );
  }

  // Event Details Screen
  if (selectedEvent) {
    return (
      <View style={styles.container}>
        <ScrollView style={styles.eventDetailsContainer}>
          <Image source={{ uri: selectedEvent.posterImage }} style={styles.eventPoster} />
          <View style={styles.eventDetails}>
            <View style={styles.eventHeader}>
              <Text style={styles.eventTitle}>{selectedEvent.title}</Text>
              <TouchableOpacity onPress={() => toggleFavorite(selectedEvent.id)}>
                <Text style={[
                  styles.favoriteButton,
                  { color: favorites.includes(selectedEvent.id) ? '#FF6B35' : '#8E8E93' }
                ]}>
                  {favorites.includes(selectedEvent.id) ? '❤️' : '🤍'}
                </Text>
              </TouchableOpacity>
            </View>
            
            <Text style={styles.eventDescription}>{selectedEvent.description}</Text>
            <Text style={styles.eventDate}>{selectedEvent.date} • {selectedEvent.time}</Text>
            <Text style={styles.eventLocation}>{selectedEvent.location}, {selectedEvent.city}</Text>
            
            <View style={styles.genresContainer}>
              {selectedEvent.genres.map((genre, index) => (
                <View key={index} style={styles.genreTag}>
                  <Text style={styles.genreText}>{genre}</Text>
                </View>
              ))}
            </View>
            
            <View style={styles.eventInfo}>
              <Text style={styles.eventPrice}>${selectedEvent.price}</Text>
              <Text style={styles.attendeesText}>{selectedEvent.attendees} people going</Text>
            </View>
            
            <TouchableOpacity style={styles.rsvpButton}>
              <Text style={styles.rsvpButtonText}>I'm Going</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
        
        <TouchableOpacity 
          style={styles.backButton} 
          onPress={() => setSelectedEvent(null)}
        >
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // Main App Screen
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          {currentScreen === 'discover' && 'Discover'}
          {currentScreen === 'search' && 'Search'}
          {currentScreen === 'favorites' && 'Favorites'}
          {currentScreen === 'profile' && 'Profile'}
        </Text>
        {currentScreen === 'profile' && (
          <TouchableOpacity onPress={() => setCurrentScreen('login')}>
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Content Area */}
      <View style={styles.content}>
        {/* Search Screen */}
        {currentScreen === 'search' && (
          <>
            <View style={styles.searchContainer}>
              <TextInput
                style={styles.searchInput}
                placeholder="Search events..."
                placeholderTextColor="#8E8E93"
                value={searchQuery}
                onChangeText={setSearchQuery}
              />
            </View>
            
            <ScrollView horizontal style={styles.genreScroll} showsHorizontalScrollIndicator={false}>
              {musicGenres.map((genre) => (
                <TouchableOpacity
                  key={genre}
                  style={[
                    styles.genreChip,
                    selectedGenres.includes(genre) && styles.selectedGenreChip
                  ]}
                  onPress={() => toggleGenre(genre)}
                >
                  <Text style={[
                    styles.genreChipText,
                    selectedGenres.includes(genre) && styles.selectedGenreChipText
                  ]}>
                    {genre}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
            
            <ScrollView style={styles.eventsList} showsVerticalScrollIndicator={false}>
              {filteredEvents.map((event) => (
                <TouchableOpacity 
                  key={event.id} 
                  style={styles.eventCard}
                  onPress={() => setSelectedEvent(event)}
                >
                  <Image source={{ uri: event.posterImage }} style={styles.eventImage} />
                  <View style={styles.eventCardContent}>
                    <Text style={styles.eventCardTitle}>{event.title}</Text>
                    <Text style={styles.eventCardDate}>{event.date} • {event.time}</Text>
                    <Text style={styles.eventCardLocation}>{event.location}, {event.city}</Text>
                    <View style={styles.eventCardFooter}>
                      <Text style={styles.eventCardPrice}>${event.price}</Text>
                      <Text style={styles.eventCardAttendees}>{event.attendees} going</Text>
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </>
        )}

        {/* Favorites Screen */}
        {currentScreen === 'favorites' && (
          <ScrollView style={styles.eventsList} showsVerticalScrollIndicator={false}>
            {favoriteEvents.length > 0 ? (
              favoriteEvents.map((event) => (
                <TouchableOpacity 
                  key={event.id} 
                  style={styles.eventCard}
                  onPress={() => setSelectedEvent(event)}
                >
                  <Image source={{ uri: event.posterImage }} style={styles.eventImage} />
                  <View style={styles.eventCardContent}>
                    <Text style={styles.eventCardTitle}>{event.title}</Text>
                    <Text style={styles.eventCardDate}>{event.date} • {event.time}</Text>
                    <Text style={styles.eventCardLocation}>{event.location}, {event.city}</Text>
                    <View style={styles.eventCardFooter}>
                      <Text style={styles.eventCardPrice}>${event.price}</Text>
                      <Text style={styles.eventCardAttendees}>{event.attendees} going</Text>
                    </View>
                  </View>
                </TouchableOpacity>
              ))
            ) : (
              <View style={styles.emptyState}>
                <Text style={styles.emptyText}>No favorites yet</Text>
                <Text style={styles.emptySubtext}>Start exploring events and save the ones you like</Text>
              </View>
            )}
          </ScrollView>
        )}

        {/* Profile Screen */}
        {currentScreen === 'profile' && (
          <ScrollView style={styles.profileContent} showsVerticalScrollIndicator={false}>
            <View style={styles.profileCard}>
              <Text style={styles.profileName}>{user?.name}</Text>
              <Text style={styles.profileEmail}>{user?.email}</Text>
              <Text style={styles.profileLocation}>{user?.city}</Text>
              
              <View style={styles.profileGenres}>
                <Text style={styles.profileGenresTitle}>Favorite Genres:</Text>
                <View style={styles.profileGenresContainer}>
                  {user?.genres.map((genre, index) => (
                    <View key={index} style={styles.profileGenreTag}>
                      <Text style={styles.profileGenreText}>{genre}</Text>
                    </View>
                  ))}
                </View>
              </View>
            </View>
            
            <TouchableOpacity style={styles.settingsButton}>
              <Text style={styles.settingsButtonText}>Settings</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.settingsButton}>
              <Text style={styles.settingsButtonText}>Help & Support</Text>
            </TouchableOpacity>
          </ScrollView>
        )}

        {/* Discover Screen (Default) */}
        {currentScreen === 'discover' && (
          <ScrollView style={styles.eventsList} showsVerticalScrollIndicator={false}>
            {mockEvents.map((event) => (
              <TouchableOpacity 
                key={event.id} 
                style={styles.eventCard}
                onPress={() => setSelectedEvent(event)}
              >
                <Image source={{ uri: event.posterImage }} style={styles.eventImage} />
                <View style={styles.eventCardContent}>
                  <Text style={styles.eventCardTitle}>{event.title}</Text>
                  <Text style={styles.eventCardDate}>{event.date} • {event.time}</Text>
                  <Text style={styles.eventCardLocation}>{event.location}, {event.city}</Text>
                  <View style={styles.eventCardFooter}>
                    <Text style={styles.eventCardPrice}>${event.price}</Text>
                    <Text style={styles.eventCardAttendees}>{event.attendees} going</Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}
      </View>

      {/* Fixed Bottom Navigation */}
      <View style={styles.bottomNavigation}>
        <TouchableOpacity 
          style={styles.tab}
          onPress={() => setCurrentScreen('discover')}
        >
          <TabIcon 
            name="discover" 
            isActive={currentScreen === 'discover'} 
            label="Discover" 
          />
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.tab}
          onPress={() => setCurrentScreen('search')}
        >
          <TabIcon 
            name="search" 
            isActive={currentScreen === 'search'} 
            label="Search" 
          />
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.tab}
          onPress={() => setCurrentScreen('favorites')}
        >
          <TabIcon 
            name="favorites" 
            isActive={currentScreen === 'favorites'} 
            label="Favorites" 
          />
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.tab}
          onPress={() => setCurrentScreen('profile')}
        >
          <TabIcon 
            name="profile" 
            isActive={currentScreen === 'profile'} 
            label="Profile" 
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  loginContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#FF6B35',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#8E8E93',
    marginBottom: 40,
  },
  form: {
    width: '100%',
    maxWidth: 300,
  },
  input: {
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: '#fff',
    borderWidth: 1,
    borderColor: '#333',
    marginBottom: 16,
  },
  button: {
    backgroundColor: '#FF6B35',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginBottom: 12,
  },
  demoButton: {
    backgroundColor: '#4CAF50',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  demoInfo: {
    marginTop: 30,
    alignItems: 'center',
  },
  demoText: {
    color: '#8E8E93',
    fontSize: 12,
    marginBottom: 4,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
    backgroundColor: '#000',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  logoutText: {
    color: '#FF6B35',
    fontSize: 16,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  searchContainer: {
    marginBottom: 20,
  },
  searchInput: {
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: '#fff',
    borderWidth: 1,
    borderColor: '#333',
  },
  genreScroll: {
    marginBottom: 20,
  },
  genreChip: {
    backgroundColor: '#1a1a1a',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#333',
  },
  selectedGenreChip: {
    backgroundColor: '#FF6B35',
    borderColor: '#FF6B35',
  },
  genreChipText: {
    color: '#8E8E93',
    fontSize: 14,
    fontWeight: '600',
  },
  selectedGenreChipText: {
    color: '#fff',
  },
  eventsList: {
    flex: 1,
  },
  eventCard: {
    backgroundColor: '#1a1a1a',
    borderRadius: 16,
    marginBottom: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#333',
  },
  eventImage: {
    width: '100%',
    height: 200,
  },
  eventCardContent: {
    padding: 16,
  },
  eventCardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  eventCardDate: {
    fontSize: 14,
    color: '#FF6B35',
    marginBottom: 4,
  },
  eventCardLocation: {
    fontSize: 14,
    color: '#8E8E93',
    marginBottom: 12,
  },
  eventCardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  eventCardPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  eventCardAttendees: {
    fontSize: 12,
    color: '#8E8E93',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 18,
    color: '#8E8E93',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#8E8E93',
    textAlign: 'center',
  },
  profileContent: {
    flex: 1,
  },
  profileCard: {
    backgroundColor: '#1a1a1a',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#333',
  },
  profileName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  profileEmail: {
    fontSize: 16,
    color: '#8E8E93',
    marginBottom: 4,
  },
  profileLocation: {
    fontSize: 14,
    color: '#8E8E93',
    marginBottom: 16,
  },
  profileGenres: {
    marginTop: 16,
  },
  profileGenresTitle: {
    fontSize: 16,
    color: '#fff',
    marginBottom: 8,
  },
  profileGenresContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  profileGenreTag: {
    backgroundColor: '#FF6B35',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginRight: 8,
    marginBottom: 4,
  },
  profileGenreText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  settingsButton: {
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#333',
  },
  settingsButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  eventDetailsContainer: {
    flex: 1,
  },
  eventPoster: {
    width: '100%',
    height: 300,
  },
  eventDetails: {
    padding: 20,
  },
  eventHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  eventTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    flex: 1,
  },
  favoriteButton: {
    fontSize: 24,
  },
  eventDescription: {
    fontSize: 16,
    color: '#fff',
    lineHeight: 24,
    marginBottom: 16,
  },
  eventDate: {
    fontSize: 18,
    color: '#FF6B35',
    marginBottom: 8,
  },
  eventLocation: {
    fontSize: 16,
    color: '#8E8E93',
    marginBottom: 16,
  },
  genresContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 20,
  },
  genreTag: {
    backgroundColor: '#FF6B35',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 8,
    marginBottom: 8,
  },
  genreText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  eventInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  eventPrice: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  attendeesText: {
    fontSize: 14,
    color: '#8E8E93',
  },
  rsvpButton: {
    backgroundColor: '#FF6B35',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  rsvpButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  backButton: {
    position: 'absolute',
    top: 60,
    left: 20,
    backgroundColor: 'rgba(0,0,0,0.7)',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  backButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  // Bottom Navigation Styles
  bottomNavigation: {
    flexDirection: 'row',
    backgroundColor: '#131313',
    borderTopWidth: 1,
    borderTopColor: '#242424',
    paddingTop: 12,
    paddingBottom: 20,
    paddingHorizontal: 24,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
  },
  tabIconContainer: {
    alignItems: 'center',
    gap: 8,
  },
  tabLabel: {
    fontSize: 11,
    color: '#949494',
    fontWeight: '600',
    fontFamily: 'Open Sans',
  },
  activeTabLabel: {
    color: '#FF6B35',
    fontWeight: '600',
  },
});