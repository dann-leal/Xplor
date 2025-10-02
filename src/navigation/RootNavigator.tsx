import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import { RootStackParamList } from '@/types';
import { useAuthStore } from '@/store';

// Import screens
import SplashScreen from '@/screens/SplashScreen';
import OnboardingStack from './OnboardingStack';
import SignUpScreen from '@/screens/SignUpScreen';
import LoginScreen from '@/screens/LoginScreen';
import MainTabs from './MainTabs';
import EventDetailsScreen from '@/screens/EventDetailsScreen';

const Stack = createStackNavigator<RootStackParamList>();


const RootNavigator: React.FC = () => {
  const { isAuthenticated, isLoading } = useAuthStore();

  if (isLoading) {
    return <SplashScreen />;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
      >
        {!isAuthenticated ? (
          <>
            <Stack.Screen name="Onboarding" component={OnboardingStack} />
            <Stack.Screen name="SignUp" component={SignUpScreen} />
            <Stack.Screen name="Login" component={LoginScreen} />
          </>
        ) : (
          <>
            <Stack.Screen name="Main" component={MainTabs} />
            <Stack.Screen 
              name="EventDetails" 
              component={EventDetailsScreen}
              options={{
                headerShown: true,
                title: 'Event Details',
                headerStyle: {
                  backgroundColor: '#000',
                },
                headerTintColor: '#fff',
                headerTitleStyle: {
                  fontWeight: 'bold',
                },
              }}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default RootNavigator;

