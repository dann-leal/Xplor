import React, { useEffect } from 'react';
import { View, Text, ScrollView, RefreshControl } from 'react-native';
import styled from 'styled-components/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '@/types';
import { useAppStore } from '@/store';
import { mockEvents } from '@/utils/mockData';
import EventCard from '@/components/EventCard';

type DiscoverScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Main'>;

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

const EventsList = styled(ScrollView)`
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

const DiscoverScreen: React.FC = () => {
  const navigation = useNavigation<DiscoverScreenNavigationProp>();
  const { events, setEvents } = useAppStore();

  useEffect(() => {
    // Load mock events
    setEvents(mockEvents);
  }, [setEvents]);

  const handleEventPress = (eventId: string) => {
    navigation.navigate('EventDetails', { eventId });
  };

  const handleRefresh = () => {
    // Simulate refresh
    setEvents(mockEvents);
  };

  return (
    <Container>
      <Header>
        <Title>Discover</Title>
        <Subtitle>Find your next music experience</Subtitle>
      </Header>

      <EventsList
        refreshControl={
          <RefreshControl
            refreshing={false}
            onRefresh={handleRefresh}
            tintColor="#FF6B35"
          />
        }
      >
        {events.length > 0 ? (
          events.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              onPress={() => handleEventPress(event.id)}
            />
          ))
        ) : (
          <EmptyState>
            <Text style={{ color: '#8E8E93', fontSize: 48 }}>🎵</Text>
            <EmptyText>No events found</EmptyText>
          </EmptyState>
        )}
      </EventsList>
    </Container>
  );
};

export default DiscoverScreen;
