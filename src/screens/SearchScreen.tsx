import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity } from 'react-native';
import styled from 'styled-components/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '@/types';
import { useAppStore } from '@/store';
import { mockEvents, musicGenres, cities } from '@/utils/mockData';
import EventCard from '@/components/EventCard';

type SearchScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Main'>;

const Container = styled(SafeAreaView)`
  flex: 1;
  background-color: #000;
`;

const Header = styled.View`
  padding: 20px;
  padding-bottom: 10px;
`;

const Title = styled.Text`
  font-size: 28px;
  font-weight: bold;
  color: #fff;
  margin-bottom: 20px;
`;

const SearchContainer = styled.View`
  flex-direction: row;
  align-items: center;
  background-color: #1a1a1a;
  border-radius: 12px;
  padding: 12px 16px;
  margin-bottom: 20px;
`;

const SearchInput = styled.TextInput`
  flex: 1;
  color: #fff;
  font-size: 16px;
  margin-left: 8px;
`;

const FilterContainer = styled.View`
  margin-bottom: 20px;
`;

const FilterTitle = styled.Text`
  color: #fff;
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 12px;
`;

const FilterRow = styled(ScrollView)`
  flex-direction: row;
`;

const FilterChip = styled(TouchableOpacity)<{ selected: boolean }>`
  background-color: ${props => props.selected ? '#FF6B35' : '#1a1a1a'};
  border-radius: 20px;
  padding: 8px 16px;
  margin-right: 12px;
  border: 1px solid ${props => props.selected ? '#FF6B35' : '#333'};
`;

const FilterText = styled.Text<{ selected: boolean }>`
  color: ${props => props.selected ? '#fff' : '#8E8E93'};
  font-size: 14px;
  font-weight: 600;
`;

const ResultsContainer = styled(ScrollView)`
  flex: 1;
  padding: 0 20px;
`;

const ResultsCount = styled.Text`
  color: #8E8E93;
  font-size: 14px;
  margin-bottom: 16px;
`;

const EmptyState = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
  padding: 40px;
`;

const EmptyText = styled.Text`
  color: #8E8E93;
  font-size: 16px;
  text-align: center;
  margin-top: 16px;
`;

const SearchScreen: React.FC = () => {
  const navigation = useNavigation<SearchScreenNavigationProp>();
  const { searchQuery, setSearchQuery, selectedGenres, setSelectedGenres, selectedCity, setSelectedCity } = useAppStore();
  const [filteredEvents, setFilteredEvents] = useState(mockEvents);

  useEffect(() => {
    filterEvents();
  }, [searchQuery, selectedGenres, selectedCity]);

  const filterEvents = () => {
    let filtered = mockEvents;

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(event =>
        event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.location.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by genres
    if (selectedGenres.length > 0) {
      filtered = filtered.filter(event =>
        selectedGenres.some(genre => event.genres.includes(genre))
      );
    }

    // Filter by city
    if (selectedCity) {
      filtered = filtered.filter(event =>
        event.city.toLowerCase().includes(selectedCity.toLowerCase())
      );
    }

    setFilteredEvents(filtered);
  };

  const toggleGenre = (genre: string) => {
    setSelectedGenres(prev =>
      prev.includes(genre)
        ? prev.filter(g => g !== genre)
        : [...prev, genre]
    );
  };

  const toggleCity = (city: string) => {
    setSelectedCity(selectedCity === city ? '' : city);
  };

  const handleEventPress = (eventId: string) => {
    navigation.navigate('EventDetails', { eventId });
  };

  return (
    <Container>
      <Header>
        <Title>Search</Title>
        
        <SearchContainer>
          <Ionicons name="search" size={20} color="#8E8E93" />
          <SearchInput
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search events, venues, artists..."
            placeholderTextColor="#8E8E93"
          />
        </SearchContainer>

        <FilterContainer>
          <FilterTitle>Genres</FilterTitle>
          <FilterRow horizontal showsHorizontalScrollIndicator={false}>
            {musicGenres.map((genre) => (
              <FilterChip
                key={genre}
                selected={selectedGenres.includes(genre)}
                onPress={() => toggleGenre(genre)}
              >
                <FilterText selected={selectedGenres.includes(genre)}>
                  {genre}
                </FilterText>
              </FilterChip>
            ))}
          </FilterRow>
        </FilterContainer>

        <FilterContainer>
          <FilterTitle>Cities</FilterTitle>
          <FilterRow horizontal showsHorizontalScrollIndicator={false}>
            {cities.map((city) => (
              <FilterChip
                key={city}
                selected={selectedCity === city}
                onPress={() => toggleCity(city)}
              >
                <FilterText selected={selectedCity === city}>
                  {city}
                </FilterText>
              </FilterChip>
            ))}
          </FilterRow>
        </FilterContainer>
      </Header>

      <ResultsContainer>
        <ResultsCount>
          {filteredEvents.length} event{filteredEvents.length !== 1 ? 's' : ''} found
        </ResultsCount>

        {filteredEvents.length > 0 ? (
          filteredEvents.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              onPress={() => handleEventPress(event.id)}
            />
          ))
        ) : (
          <EmptyState>
            <Text style={{ color: '#8E8E93', fontSize: 48 }}>🔍</Text>
            <EmptyText>No events match your search</EmptyText>
          </EmptyState>
        )}
      </ResultsContainer>
    </Container>
  );
};

export default SearchScreen;
