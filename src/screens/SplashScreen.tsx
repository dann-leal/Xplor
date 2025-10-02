import React, { useEffect } from 'react';
import { View, Text, Image } from 'react-native';
import styled from 'styled-components/native';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuthStore } from '@/store';

const Container = styled(LinearGradient)`
  flex: 1;
  justify-content: center;
  align-items: center;
  background-color: #000;
`;

const LogoContainer = styled.View`
  align-items: center;
  margin-bottom: 50px;
`;

const Logo = styled.Text`
  font-size: 48px;
  font-weight: bold;
  color: #FF6B35;
  margin-bottom: 10px;
`;

const Subtitle = styled.Text`
  font-size: 16px;
  color: #8E8E93;
  text-align: center;
`;

const LoadingText = styled.Text`
  font-size: 14px;
  color: #8E8E93;
  margin-top: 20px;
`;

const SplashScreen: React.FC = () => {
  const { setLoading } = useAuthStore();

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, [setLoading]);

  return (
    <Container colors={['#000', '#1a1a1a']}>
      <LogoContainer>
        <Logo>Xplor</Logo>
        <Subtitle>Discover Music Events</Subtitle>
      </LogoContainer>
      <LoadingText>Loading...</LoadingText>
    </Container>
  );
};

export default SplashScreen;

