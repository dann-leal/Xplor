import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import styled from 'styled-components/native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '@/types';
import { useAuthStore } from '@/store';

type SignUpScreenNavigationProp = StackNavigationProp<RootStackParamList, 'SignUp'>;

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

const LoginLink = styled.View`
  align-items: center;
  margin-top: 20px;
`;

const LoginText = styled.Text`
  color: #8E8E93;
  font-size: 14px;
`;

const LoginLinkText = styled.Text`
  color: #FF6B35;
  font-size: 14px;
  font-weight: 600;
`;

const SignUpScreen: React.FC = () => {
  const navigation = useNavigation<SignUpScreenNavigationProp>();
  const { signUp, isLoading } = useAuthStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const handleSignUp = async () => {
    if (!email || !password || !name) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    try {
      await signUp(email, password, name);
      // Navigate to onboarding
      navigation.navigate('Onboarding');
    } catch (error) {
      Alert.alert('Error', 'Failed to create account');
    }
  };

  const handleDemoLogin = () => {
    // Login as demo user
    signUp('demo@xplor.com', 'demo123', 'Demo User');
  };

  return (
    <Container colors={['#000', '#1a1a1a']}>
      <Header>
        <Title>Create Account</Title>
        <Subtitle>Join Xplor to discover amazing music events in your city</Subtitle>
      </Header>

      <Form>
        <InputContainer>
          <Label>Full Name</Label>
          <Input
            value={name}
            onChangeText={setName}
            placeholder="Enter your full name"
            placeholderTextColor="#8E8E93"
          />
        </InputContainer>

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
            placeholder="Create a password"
            placeholderTextColor="#8E8E93"
            secureTextEntry
          />
        </InputContainer>

        <Button onPress={handleSignUp} disabled={isLoading}>
          <ButtonText>{isLoading ? 'Creating Account...' : 'Create Account'}</ButtonText>
        </Button>

        <SocialButton onPress={() => handleSocialSignUp('Apple')}>
          <Ionicons name="logo-apple" size={20} color="#fff" />
          <SocialButtonText>Continue with Apple</SocialButtonText>
        </SocialButton>

        <SocialButton onPress={() => handleSocialSignUp('Google')}>
          <Ionicons name="logo-google" size={20} color="#fff" />
          <SocialButtonText>Continue with Google</SocialButtonText>
        </SocialButton>

        <SocialButton onPress={() => handleSocialSignUp('Facebook')}>
          <Ionicons name="logo-facebook" size={20} color="#fff" />
          <SocialButtonText>Continue with Facebook</SocialButtonText>
        </SocialButton>

        <Button onPress={handleDemoLogin} style={{ backgroundColor: '#4CAF50' }}>
          <ButtonText>Demo Login</ButtonText>
        </Button>
      </Form>

      <LoginLink>
        <LoginText>Already have an account? </LoginText>
        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <LoginLinkText>Sign In</LoginLinkText>
        </TouchableOpacity>
      </LoginLink>
    </Container>
  );
};

export default SignUpScreen;
