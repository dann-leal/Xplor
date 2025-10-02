import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import styled from 'styled-components/native';
import { Ionicons } from '@expo/vector-icons';
import { Event } from '@/types';

const Card = styled(TouchableOpacity)`
  background-color: #1a1a1a;
  border-radius: 16px;
  margin-bottom: 16px;
  overflow: hidden;
  border: 1px solid #333;
`;

const PosterImage = styled(Image)`
  width: 100%;
  height: 200px;
`;

const Content = styled.View`
  padding: 16px;
`;

const Title = styled.Text`
  font-size: 18px;
  font-weight: bold;
  color: #fff;
  margin-bottom: 8px;
`;

const DateText = styled.Text`
  font-size: 14px;
  color: #FF6B35;
  margin-bottom: 4px;
`;

const LocationText = styled.Text`
  font-size: 14px;
  color: #8E8E93;
  margin-bottom: 12px;
`;

const GenreContainer = styled.View`
  flex-direction: row;
  flex-wrap: wrap;
  margin-bottom: 12px;
`;

const GenreTag = styled.View`
  background-color: #FF6B35;
  border-radius: 12px;
  padding: 4px 8px;
  margin-right: 8px;
  margin-bottom: 4px;
`;

const GenreText = styled.Text`
  color: #fff;
  font-size: 12px;
  font-weight: 600;
`;

const Footer = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`;

const AttendeesContainer = styled.View`
  flex-direction: row;
  align-items: center;
`;

const AvatarContainer = styled.View`
  flex-direction: row;
`;

const Avatar = styled.View`
  width: 24px;
  height: 24px;
  border-radius: 12px;
  background-color: #FF6B35;
  margin-left: -8px;
  border: 2px solid #1a1a1a;
`;

const AttendeesText = styled.Text`
  color: #8E8E93;
  font-size: 12px;
  margin-left: 8px;
`;

const PriceText = styled.Text`
  color: #fff;
  font-size: 16px;
  font-weight: bold;
`;

interface EventCardProps {
  event: Event;
  onPress: () => void;
}

const EventCard: React.FC<EventCardProps> = ({ event, onPress }) => {
  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });
  };

  const formatTime = (time: string) => {
    return time;
  };

  return (
    <Card onPress={onPress}>
      <PosterImage source={{ uri: event.posterImage }} />
      <Content>
        <Title>{event.title}</Title>
        <DateText>{formatDate(event.date)} • {formatTime(event.time)}</DateText>
        <LocationText>{event.location}, {event.city}</LocationText>
        
        <GenreContainer>
          {event.genres.slice(0, 3).map((genre) => (
            <GenreTag key={genre}>
              <GenreText>{genre}</GenreText>
            </GenreTag>
          ))}
        </GenreContainer>

        <Footer>
          <AttendeesContainer>
            <AvatarContainer>
              {event.attendees.slice(0, 3).map((_, index) => (
                <Avatar key={index} />
              ))}
            </AvatarContainer>
            <AttendeesText>{event.attendees.length} going</AttendeesText>
          </AttendeesContainer>
          
          {event.price && (
            <PriceText>${event.price}</PriceText>
          )}
        </Footer>
      </Content>
    </Card>
  );
};

export default EventCard;
