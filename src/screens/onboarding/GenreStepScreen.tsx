import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Alert } from 'react-native';
import styled from 'styled-components/native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { OnboardingStackParamList } from '@/types';
import { useAuthStore } from '@/store';
import { musicGenres } from '@/utils/mockData';

type GenreStepScreenNavigationProp = StackNavigationProp<OnboardingStackParamList, 'GenreStep'>;

const Container = styled(LinearGradient)`
  flex: 1;
  padding: 20px;
`;

const Header = styled.View`
  margin-top: 60px;
  margin-bottom: 40px;
`;

const Title = styled.Text`
  font-size: 32px;
  font-weight: bold;
  color: #fff;
  margin-bottom: 10px;
`;

const Subtitle = styled.Text`
  font-size: 16px;
  color: #8E8E93;
  line-height: 24px;
`;

const GenreGrid = styled(ScrollView)`
  flex: 1;
`;

const GenreRow = styled.View`
  flex-direction: row;
  flex-wrap: wrap;
  margin-bottom: 16px;
`;

const GenreChip = styled(TouchableOpacity)<{ selected: boolean }>`
  background-color: ${props => props.selected ? '#FF6B35' : '#1a1a1a'};
  border-radius: 20px;
  padding: 12px 20px;
  margin-right: 12px;
  margin-bottom: 12px;
  border: 1px solid ${props => props.selected ? '#FF6B35' : '#333'};
`;

const GenreText = styled.Text<{ selected: boolean }>`
  color: ${props => props.selected ? '#fff' : '#8E8E93'};
  font-size: 14px;
  font-weight: 600;
`;

const Button = styled(TouchableOpacity)`
  background-color: #FF6B35;
  border-radius: 12px;
  padding: 16px;
  align-items: center;
  margin-top: 20px;
`;

const ButtonText = styled.Text`
  color: #fff;
  font-size: 16px;
  font-weight: bold;
`;

const SkipButton = styled(TouchableOpacity)`
  align-items: center;
  margin-top: 16px;
`;

const SkipText = styled.Text`
  color: #8E8E93;
  font-size: 14px;
`;

const SelectedCount = styled.Text`
  color: #FF6B35;
  font-size: 14px;
  text-align: center;
  margin-bottom: 20px;
`;

const GenreStepScreen: React.FC = () => {
  const navigation = useNavigation<GenreStepScreenNavigationProp>();
  const { updateUser } = useAuthStore();
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);

  const toggleGenre = (genre: string) => {
    setSelectedGenres(prev => 
      prev.includes(genre) 
        ? prev.filter(g => g !== genre)
        : [...prev, genre]
    );
  };

  const handleContinue = () => {
    updateUser({ favoriteGenres: selectedGenres });
    // Navigate to main app
    navigation.navigate('Main' as any);
  };

  const handleSkip = () => {
    navigation.navigate('Main' as any);
  };

  return (
    <Container colors={['#000', '#1a1a1a']}>
      <Header>
        <Title>What music do you love?</Title>
        <Subtitle>Select your favorite genres to get personalized event recommendations</Subtitle>
      </Header>

      <GenreGrid>
        <SelectedCount>
          {selectedGenres.length} genre{selectedGenres.length !== 1 ? 's' : ''} selected
        </SelectedCount>
        
        <GenreRow>
          {musicGenres.map((genre) => (
            <GenreChip
              key={genre}
              selected={selectedGenres.includes(genre)}
              onPress={() => toggleGenre(genre)}
            >
              <GenreText selected={selectedGenres.includes(genre)}>
                {genre}
              </GenreText>
            </GenreChip>
          ))}
        </GenreRow>
      </GenreGrid>

      <Button onPress={handleContinue}>
        <ButtonText>Continue</ButtonText>
      </Button>

      <SkipButton onPress={handleSkip}>
        <SkipText>Skip for now</SkipText>
      </SkipButton>
    </Container>
  );
};

export default GenreStepScreen;
