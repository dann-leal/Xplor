import React, { useState } from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity, Share, Alert } from 'react-native';
import styled from 'styled-components/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRoute, RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '@/types';
import { useAppStore } from '@/store';
import { mockEvents } from '@/utils/mockData';

type EventDetailsScreenRouteProp = RouteProp<RootStackParamList, 'EventDetails'>;

const Container = styled(SafeAreaView)`
  flex: 1;
  background-color: #000;
`;

const ScrollContainer = styled(ScrollView)`
  flex: 1;
`;

const PosterImage = styled(Image)`
  width: 100%;
  height: 300px;
`;

const Content = styled.View`
  padding: 20px;
`;

const Title = styled.Text`
  font-size: 28px;
  font-weight: bold;
  color: #fff;
  margin-bottom: 12px;
`;

const DateText = styled.Text`
  font-size: 18px;
  color: #FF6B35;
  margin-bottom: 8px;
`;

const LocationText = styled.Text`
  font-size: 16px;
  color: #8E8E93;
  margin-bottom: 20px;
`;

const Description = styled.Text`
  font-size: 16px;
  color: #fff;
  line-height: 24px;
  margin-bottom: 24px;
`;

const Section = styled.View`
  margin-bottom: 24px;
`;

const SectionTitle = styled.Text`
  font-size: 18px;
  font-weight: bold;
  color: #fff;
  margin-bottom: 12px;
`;

const GenreContainer = styled.View`
  flex-direction: row;
  flex-wrap: wrap;
`;

const GenreTag = styled.View`
  background-color: #FF6B35;
  border-radius: 12px;
  padding: 6px 12px;
  margin-right: 8px;
  margin-bottom: 8px;
`;

const GenreText = styled.Text`
  color: #fff;
  font-size: 14px;
  font-weight: 600;
`;

const InfoRow = styled.View`
  flex-direction: row;
  align-items: center;
  margin-bottom: 12px;
`;

const InfoIcon = styled(Ionicons)`
  margin-right: 12px;
`;

const InfoText = styled.Text`
  color: #fff;
  font-size: 16px;
`;

const AttendeesContainer = styled.View`
  flex-direction: row;
  align-items: center;
  margin-bottom: 20px;
`;

const AttendeesText = styled.Text`
  color: #8E8E93;
  font-size: 16px;
  margin-left: 8px;
`;

const ActionButtons = styled.View`
  flex-direction: row;
  margin-top: 20px;
`;

const PrimaryButton = styled(TouchableOpacity)`
  background-color: #FF6B35;
  border-radius: 12px;
  padding: 16px;
  flex: 1;
  align-items: center;
  margin-right: 12px;
`;

const PrimaryButtonText = styled.Text`
  color: #fff;
  font-size: 16px;
  font-weight: bold;
`;

const SecondaryButton = styled(TouchableOpacity)`
  background-color: #1a1a1a;
  border-radius: 12px;
  padding: 16px;
  border: 1px solid #333;
  align-items: center;
  margin-left: 12px;
`;

const EventDetailsScreen: React.FC = () => {
  const route = useRoute<EventDetailsScreenRouteProp>();
  const { eventId } = route.params;
  const { favorites, addToFavorites, removeFromFavorites } = useAppStore();
  
  const event = mockEvents.find(e => e.id === eventId);
  const isFavorite = favorites.includes(eventId);

  const handleRSVP = () => {
    Alert.alert('RSVP', 'RSVP functionality will be available soon!');
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Check out this event: ${event?.title}`,
        title: event?.title,
      });
    } catch (error) {
      console.log('Error sharing:', error);
    }
  };

  const handleFavorite = () => {
    if (isFavorite) {
      removeFromFavorites(eventId);
    } else {
      addToFavorites(eventId);
    }
  };

  if (!event) {
    return (
      <Container>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ color: '#8E8E93', fontSize: 16 }}>Event not found</Text>
        </View>
      </Container>
    );
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <Container>
      <ScrollContainer>
        <PosterImage source={{ uri: event.posterImage }} />
        
        <Content>
          <Title>{event.title}</Title>
          <DateText>{formatDate(event.date)} • {event.time}</DateText>
          <LocationText>{event.location}, {event.city}</LocationText>

          <Description>{event.description}</Description>

          <Section>
            <SectionTitle>Genres</SectionTitle>
            <GenreContainer>
              {event.genres.map((genre) => (
                <GenreTag key={genre}>
                  <GenreText>{genre}</GenreText>
                </GenreTag>
              ))}
            </GenreContainer>
          </Section>

          <Section>
            <SectionTitle>Event Details</SectionTitle>
            
            <InfoRow>
              <InfoIcon name="location-outline" size={20} color="#8E8E93" />
              <InfoText>{event.address}</InfoText>
            </InfoRow>

            <InfoRow>
              <InfoIcon name="people-outline" size={20} color="#8E8E93" />
              <InfoText>
                {event.attendees.length} going
                {event.maxAttendees && ` of ${event.maxAttendees}`}
              </InfoText>
            </InfoRow>

            <InfoRow>
              <InfoIcon name="business-outline" size={20} color="#8E8E93" />
              <InfoText>Organized by {event.organizer}</InfoText>
            </InfoRow>

            {event.price && (
              <InfoRow>
                <InfoIcon name="card-outline" size={20} color="#8E8E93" />
                <InfoText>${event.price}</InfoText>
              </InfoRow>
            )}
          </Section>

          <ActionButtons>
            <PrimaryButton onPress={handleRSVP}>
              <PrimaryButtonText>I'm Going</PrimaryButtonText>
            </PrimaryButton>
            
            <SecondaryButton onPress={handleShare}>
              <Ionicons name="share-outline" size={20} color="#fff" />
            </SecondaryButton>
            
            <SecondaryButton onPress={handleFavorite}>
              <Ionicons 
                name={isFavorite ? "heart" : "heart-outline"} 
                size={20} 
                color={isFavorite ? "#FF6B35" : "#fff"} 
              />
            </SecondaryButton>
          </ActionButtons>
        </Content>
      </ScrollContainer>
    </Container>
  );
};

export default EventDetailsScreen;
