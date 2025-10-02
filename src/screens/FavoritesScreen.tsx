import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import styled from 'styled-components/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '@/types';
import { useAppStore } from '@/store';
import { mockEvents } from '@/utils/mockData';
import EventCard from '@/components/EventCard';

type FavoritesScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Main'>;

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
  margin-bottom: 8px;
`;

const Subtitle = styled.Text`
  font-size: 16px;
  color: #8E8E93;
`;

const FavoritesList = styled(ScrollView)`
  flex: 1;
  padding: 0 20px;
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

const EmptySubtext = styled.Text`
  color: #8E8E93;
  font-size: 14px;
  text-align: center;
  margin-top: 8px;
`;

const DiscoverButton = styled(TouchableOpacity)`
  background-color: #FF6B35;
  border-radius: 12px;
  padding: 12px 24px;
  margin-top: 20px;
`;

const DiscoverButtonText = styled.Text`
  color: #fff;
  font-size: 16px;
  font-weight: 600;
`;

const FavoritesScreen: React.FC = () => {
  const navigation = useNavigation<FavoritesScreenNavigationProp>();
  const { favorites, addToFavorites, removeFromFavorites } = useAppStore();
  const [favoriteEvents, setFavoriteEvents] = useState(mockEvents.filter(event => favorites.includes(event.id)));

  useEffect(() => {
    setFavoriteEvents(mockEvents.filter(event => favorites.includes(event.id)));
  }, [favorites]);

  const handleEventPress = (eventId: string) => {
    navigation.navigate('EventDetails', { eventId });
  };

  const handleDiscoverPress = () => {
    // Navigate to discover tab
    navigation.navigate('Discover' as any);
  };

  return (
    <Container>
      <Header>
        <Title>Favorites</Title>
        <Subtitle>Events you've saved for later</Subtitle>
      </Header>

      <FavoritesList>
        {favoriteEvents.length > 0 ? (
          favoriteEvents.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              onPress={() => handleEventPress(event.id)}
            />
          ))
        ) : (
          <EmptyState>
            <Text style={{ color: '#8E8E93', fontSize: 48 }}>❤️</Text>
            <EmptyText>No favorites yet</EmptyText>
            <EmptySubtext>Start exploring events and save the ones you like</EmptySubtext>
            <DiscoverButton onPress={handleDiscoverPress}>
              <DiscoverButtonText>Discover Events</DiscoverButtonText>
            </DiscoverButton>
          </EmptyState>
        )}
      </FavoritesList>
    </Container>
  );
};

export default FavoritesScreen;
