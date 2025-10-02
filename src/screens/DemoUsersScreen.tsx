import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import styled from 'styled-components/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuthStore } from '@/store';
import { mockUsers } from '@/utils/mockUsers';

const Container = styled(SafeAreaView)`
  flex: 1;
  background-color: #000;
  padding: 20px;
`;

const Title = styled.Text`
  font-size: 24px;
  font-weight: bold;
  color: #fff;
  margin-bottom: 20px;
`;

const Subtitle = styled.Text`
  font-size: 16px;
  color: #8E8E93;
  margin-bottom: 30px;
`;

const UserCard = styled(TouchableOpacity)`
  background-color: #1a1a1a;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 12px;
  border: 1px solid #333;
`;

const UserName = styled.Text`
  font-size: 18px;
  font-weight: bold;
  color: #fff;
  margin-bottom: 4px;
`;

const UserEmail = styled.Text`
  font-size: 14px;
  color: #8E8E93;
  margin-bottom: 8px;
`;

const UserInfo = styled.Text`
  font-size: 12px;
  color: #FF6B35;
`;

const GenreContainer = styled.View`
  flex-direction: row;
  flex-wrap: wrap;
  margin-top: 8px;
`;

const GenreTag = styled.View`
  background-color: #FF6B35;
  border-radius: 8px;
  padding: 2px 6px;
  margin-right: 6px;
  margin-bottom: 4px;
`;

const GenreText = styled.Text`
  color: #fff;
  font-size: 10px;
  font-weight: 600;
`;

const DemoUsersScreen: React.FC = () => {
  const { setUser } = useAuthStore();

  const handleUserLogin = (user: any) => {
    const { password, ...userWithoutPassword } = user;
    setUser(userWithoutPassword);
  };

  return (
    <Container>
      <Title>Demo Users</Title>
      <Subtitle>Tap on any user to login as them for testing</Subtitle>
      
      <ScrollView>
        {mockUsers.map((user) => (
          <UserCard key={user.id} onPress={() => handleUserLogin(user)}>
            <UserName>{user.name}</UserName>
            <UserEmail>{user.email}</UserEmail>
            <UserInfo>Password: {user.password}</UserInfo>
            {user.city && (
              <UserInfo>Location: {user.city}{user.neighborhood && `, ${user.neighborhood}`}</UserInfo>
            )}
            {user.favoriteGenres.length > 0 && (
              <>
                <Text style={{ color: '#8E8E93', fontSize: 12, marginTop: 8 }}>
                  Favorite Genres:
                </Text>
                <GenreContainer>
                  {user.favoriteGenres.map((genre) => (
                    <GenreTag key={genre}>
                      <GenreText>{genre}</GenreText>
                    </GenreTag>
                  ))}
                </GenreContainer>
              </>
            )}
          </UserCard>
        ))}
      </ScrollView>
    </Container>
  );
};

export default DemoUsersScreen;
