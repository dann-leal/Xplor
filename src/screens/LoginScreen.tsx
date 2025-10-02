import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import styled from 'styled-components/native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '@/types';
import { useAuthStore } from '@/store';

type LoginScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Login'>;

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

const Button = styled(TouchableOpacity)`
  background-color: #FF6B35;
  border-radius: 12px;
  padding: 16px;
  align-items: center;
  margin-bottom: 16px;
`;

const ButtonText = styled.Text`
  color: #fff;
  font-size: 16px;
  font-weight: bold;
`;

const SocialButton = styled(TouchableOpacity)`
  background-color: #1a1a1a;
  border-radius: 12px;
  padding: 16px;
  align-items: center;
  margin-bottom: 12px;
  border: 1px solid #333;
  flex-direction: row;
  justify-content: center;
`;

const SocialButtonText = styled.Text`
  color: #fff;
  font-size: 16px;
  font-weight: 600;
  margin-left: 10px;
`;

const SignUpLink = styled.View`
  align-items: center;
  margin-top: 20px;
`;

const SignUpText = styled.Text`
  color: #8E8E93;
  font-size: 14px;
`;

const SignUpLinkText = styled.Text`
  color: #FF6B35;
  font-size: 14px;
  font-weight: 600;
`;

const LoginScreen: React.FC = () => {
  const navigation = useNavigation<LoginScreenNavigationProp>();
  const { login, isLoading } = useAuthStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    try {
      await login(email, password);
      // Navigation will be handled by the auth state change
    } catch (error) {
      Alert.alert('Error', 'Failed to login');
    }
  };

  const handleDemoLogin = () => {
    // Login as demo user
    login('demo@xplor.com', 'demo123');
  };

  return (
    <Container colors={['#000', '#1a1a1a']}>
      <Header>
        <Title>Welcome Back</Title>
        <Subtitle>Sign in to continue discovering amazing music events</Subtitle>
      </Header>

      <Form>
        <InputContainer>
          <Label>Email</Label>
          <Input
            value={email}
            onChangeText={setEmail}
            placeholder="Enter your email"
            placeholderTextColor="#8E8E93"
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </InputContainer>

        <InputContainer>
          <Label>Password</Label>
          <Input
            value={password}
            onChangeText={setPassword}
            placeholder="Enter your password"
            placeholderTextColor="#8E8E93"
            secureTextEntry
          />
        </InputContainer>

        <Button onPress={handleLogin} disabled={isLoading}>
          <ButtonText>{isLoading ? 'Signing In...' : 'Sign In'}</ButtonText>
        </Button>

        <SocialButton onPress={() => handleSocialLogin('Apple')}>
          <Ionicons name="logo-apple" size={20} color="#fff" />
          <SocialButtonText>Continue with Apple</SocialButtonText>
        </SocialButton>

        <SocialButton onPress={() => handleSocialLogin('Google')}>
          <Ionicons name="logo-google" size={20} color="#fff" />
          <SocialButtonText>Continue with Google</SocialButtonText>
        </SocialButton>

        <SocialButton onPress={() => handleSocialLogin('Facebook')}>
          <Ionicons name="logo-facebook" size={20} color="#fff" />
          <SocialButtonText>Continue with Facebook</SocialButtonText>
        </SocialButton>

        <Button onPress={handleDemoLogin} style={{ backgroundColor: '#4CAF50' }}>
          <ButtonText>Demo Login</ButtonText>
        </Button>
      </Form>

      <SignUpLink>
        <SignUpText>Don't have an account? </SignUpText>
        <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
          <SignUpLinkText>Sign Up</SignUpLinkText>
        </TouchableOpacity>
      </SignUpLink>
    </Container>
  );
};

export default LoginScreen;
