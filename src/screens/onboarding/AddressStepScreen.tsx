import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import styled from 'styled-components/native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { OnboardingStackParamList } from '@/types';
import { useAuthStore } from '@/store';
import { cities } from '@/utils/mockData';

type AddressStepScreenNavigationProp = StackNavigationProp<OnboardingStackParamList, 'AddressStep'>;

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

const Form = styled.View`
  flex: 1;
`;

const InputContainer = styled.View`
  margin-bottom: 20px;
`;

const Label = styled.Text`
  font-size: 16px;
  color: #fff;
  margin-bottom: 8px;
  font-weight: 600;
`;

const Input = styled.TextInput`
  background-color: #1a1a1a;
  border-radius: 12px;
  padding: 16px;
  font-size: 16px;
  color: #fff;
  border: 1px solid #333;
`;

const Dropdown = styled(TouchableOpacity)`
  background-color: #1a1a1a;
  border-radius: 12px;
  padding: 16px;
  border: 1px solid #333;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`;

const DropdownText = styled.Text`
  color: #fff;
  font-size: 16px;
`;

const DropdownPlaceholder = styled.Text`
  color: #8E8E93;
  font-size: 16px;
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

const AddressStepScreen: React.FC = () => {
  const navigation = useNavigation<AddressStepScreenNavigationProp>();
  const { updateUser } = useAuthStore();
  const [city, setCity] = useState('');
  const [neighborhood, setNeighborhood] = useState('');
  const [showCityDropdown, setShowCityDropdown] = useState(false);

  const handleContinue = () => {
    updateUser({ city, neighborhood });
    navigation.navigate('GenreStep');
  };

  const handleSkip = () => {
    navigation.navigate('GenreStep');
  };

  return (
    <Container colors={['#000', '#1a1a1a']}>
      <Header>
        <Title>Where are you?</Title>
        <Subtitle>Help us find events near you by sharing your location</Subtitle>
      </Header>

      <Form>
        <InputContainer>
          <Label>City</Label>
          <Dropdown onPress={() => setShowCityDropdown(!showCityDropdown)}>
            {city ? (
              <DropdownText>{city}</DropdownText>
            ) : (
              <DropdownPlaceholder>Select your city</DropdownPlaceholder>
            )}
            <Text style={{ color: '#8E8E93' }}>▼</Text>
          </Dropdown>
          
          {showCityDropdown && (
            <ScrollView style={{ 
              backgroundColor: '#1a1a1a', 
              borderRadius: 12, 
              marginTop: 8, 
              maxHeight: 200,
              border: '1px solid #333'
            }}>
              {cities.map((cityName) => (
                <TouchableOpacity
                  key={cityName}
                  onPress={() => {
                    setCity(cityName);
                    setShowCityDropdown(false);
                  }}
                  style={{ padding: 16, borderBottomWidth: 1, borderBottomColor: '#333' }}
                >
                  <Text style={{ color: '#fff', fontSize: 16 }}>{cityName}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          )}
        </InputContainer>

        <InputContainer>
          <Label>Neighborhood (Optional)</Label>
          <Input
            value={neighborhood}
            onChangeText={setNeighborhood}
            placeholder="Enter your neighborhood"
            placeholderTextColor="#8E8E93"
          />
        </InputContainer>

        <Button onPress={handleContinue}>
          <ButtonText>Continue</ButtonText>
        </Button>

        <SkipButton onPress={handleSkip}>
          <SkipText>Skip for now</SkipText>
        </SkipButton>
      </Form>
    </Container>
  );
};

export default AddressStepScreen;
