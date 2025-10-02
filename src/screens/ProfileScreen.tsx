import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, Alert } from 'react-native';
import styled from 'styled-components/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAuthStore } from '@/store';

const Container = styled(SafeAreaView)`
  flex: 1;
  background-color: #000;
`;

const Header = styled.View`
  padding: 20px;
  padding-bottom: 10px;
`;

const Title = styled.Text`
  font-size: 28px;
  font-weight: bold;
  color: #fff;
  margin-bottom: 8px;
`;

const Subtitle = styled.Text`
  font-size: 16px;
  color: #8E8E93;
`;

const ProfileContent = styled(ScrollView)`
  flex: 1;
  padding: 0 20px;
`;

const UserInfo = styled.View`
  background-color: #1a1a1a;
  border-radius: 16px;
  padding: 20px;
  margin-bottom: 20px;
  border: 1px solid #333;
`;

const UserName = styled.Text`
  font-size: 24px;
  font-weight: bold;
  color: #fff;
  margin-bottom: 8px;
`;

const UserEmail = styled.Text`
  font-size: 16px;
  color: #8E8E93;
  margin-bottom: 16px;
`;

const UserLocation = styled.Text`
  font-size: 14px;
  color: #8E8E93;
`;

const Section = styled.View`
  margin-bottom: 24px;
`;

const SectionTitle = styled.Text`
  font-size: 18px;
  font-weight: bold;
  color: #fff;
  margin-bottom: 16px;
`;

const MenuItem = styled(TouchableOpacity)`
  background-color: #1a1a1a;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 12px;
  flex-direction: row;
  align-items: center;
  border: 1px solid #333;
`;

const MenuIcon = styled(Ionicons)`
  margin-right: 16px;
`;

const MenuText = styled.Text`
  color: #fff;
  font-size: 16px;
  font-weight: 600;
  flex: 1;
`;

const MenuArrow = styled(Ionicons)`
  color: #8E8E93;
`;

const GenreContainer = styled.View`
  flex-direction: row;
  flex-wrap: wrap;
  margin-top: 8px;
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

const LogoutButton = styled(TouchableOpacity)`
  background-color: #FF3B30;
  border-radius: 12px;
  padding: 16px;
  align-items: center;
  margin-top: 20px;
`;

const LogoutButtonText = styled.Text`
  color: #fff;
  font-size: 16px;
  font-weight: bold;
`;

const ProfileScreen: React.FC = () => {
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Logout', style: 'destructive', onPress: logout },
      ]
    );
  };

  const handleMenuPress = (item: string) => {
    Alert.alert('Coming Soon', `${item} will be available soon`);
  };

  return (
    <Container>
      <Header>
        <Title>Profile</Title>
        <Subtitle>Manage your account and preferences</Subtitle>
      </Header>

      <ProfileContent>
        <UserInfo>
          <UserName>{user?.name || 'User'}</UserName>
          <UserEmail>{user?.email || 'user@example.com'}</UserEmail>
          {user?.city && (
            <UserLocation>
              {user.city}{user.neighborhood && `, ${user.neighborhood}`}
            </UserLocation>
          )}
          
          {user?.favoriteGenres && user.favoriteGenres.length > 0 && (
            <>
              <Text style={{ color: '#8E8E93', fontSize: 14, marginTop: 16, marginBottom: 8 }}>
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
        </UserInfo>

        <Section>
          <SectionTitle>Account</SectionTitle>
          
          <MenuItem onPress={() => handleMenuPress('Edit Profile')}>
            <MenuIcon name="person-outline" size={20} color="#8E8E93" />
            <MenuText>Edit Profile</MenuText>
            <MenuArrow name="chevron-forward" size={16} />
          </MenuItem>

          <MenuItem onPress={() => handleMenuPress('Notifications')}>
            <MenuIcon name="notifications-outline" size={20} color="#8E8E93" />
            <MenuText>Notifications</MenuText>
            <MenuArrow name="chevron-forward" size={16} />
          </MenuItem>

          <MenuItem onPress={() => handleMenuPress('Privacy')}>
            <MenuIcon name="shield-outline" size={20} color="#8E8E93" />
            <MenuText>Privacy & Security</MenuText>
            <MenuArrow name="chevron-forward" size={16} />
          </MenuItem>
        </Section>

        <Section>
          <SectionTitle>Preferences</SectionTitle>
          
          <MenuItem onPress={() => handleMenuPress('Music Preferences')}>
            <MenuIcon name="musical-notes-outline" size={20} color="#8E8E93" />
            <MenuText>Music Preferences</MenuText>
            <MenuArrow name="chevron-forward" size={16} />
          </MenuItem>

          <MenuItem onPress={() => handleMenuPress('Location Settings')}>
            <MenuIcon name="location-outline" size={20} color="#8E8E93" />
            <MenuText>Location Settings</MenuText>
            <MenuArrow name="chevron-forward" size={16} />
          </MenuItem>
        </Section>

        <Section>
          <SectionTitle>Support</SectionTitle>
          
          <MenuItem onPress={() => handleMenuPress('Help Center')}>
            <MenuIcon name="help-circle-outline" size={20} color="#8E8E93" />
            <MenuText>Help Center</MenuText>
            <MenuArrow name="chevron-forward" size={16} />
          </MenuItem>

          <MenuItem onPress={() => handleMenuPress('Contact Us')}>
            <MenuIcon name="mail-outline" size={20} color="#8E8E93" />
            <MenuText>Contact Us</MenuText>
            <MenuArrow name="chevron-forward" size={16} />
          </MenuItem>

          <MenuItem onPress={() => handleMenuPress('About')}>
            <MenuIcon name="information-circle-outline" size={20} color="#8E8E93" />
            <MenuText>About Xplor</MenuText>
            <MenuArrow name="chevron-forward" size={16} />
          </MenuItem>
        </Section>

        <LogoutButton onPress={handleLogout}>
          <LogoutButtonText>Logout</LogoutButtonText>
        </LogoutButton>
      </ProfileContent>
    </Container>
  );
};

export default ProfileScreen;
