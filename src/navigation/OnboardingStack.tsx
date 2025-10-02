import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { OnboardingStackParamList } from '@/types';

// Import onboarding screens
import SignUpStepScreen from '@/screens/onboarding/SignUpStepScreen';
import AddressStepScreen from '@/screens/onboarding/AddressStepScreen';
import GenreStepScreen from '@/screens/onboarding/GenreStepScreen';

const Stack = createStackNavigator<OnboardingStackParamList>();

const OnboardingStack: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="SignUpStep" component={SignUpStepScreen} />
      <Stack.Screen name="AddressStep" component={AddressStepScreen} />
      <Stack.Screen name="GenreStep" component={GenreStepScreen} />
    </Stack.Navigator>
  );
};

export default OnboardingStack;

