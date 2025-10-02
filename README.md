# Xplor - Music Event Explorer

A React Native + Expo + TypeScript mobile app for discovering music events in your city.

![Xplor App](https://img.shields.io/badge/React%20Native-0.73.6-blue.svg)
![Expo](https://img.shields.io/badge/Expo-~50.0.0-black.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.1.3-blue.svg)
![License](https://img.shields.io/badge/License-MIT-green.svg)

## 🎵 Features

- **🔐 Authentication**: Mock user system with pre-configured test accounts
- **📱 Onboarding**: 3-step flow (Sign Up → Address → Music Preferences)
- **🎪 Event Discovery**: Browse events with filters by genre, city, and search
- **❤️ Favorites**: Save events for later
- **👤 Profile**: User account management and preferences
- **🎨 Modern UI**: Clean design with dark theme and orange accents
- **📱 Mobile-First**: Optimized for mobile devices with touch interactions

## 🚀 Tech Stack

- **React Native** + **Expo** + **TypeScript**
- **React Navigation** (Stack + Bottom Tabs)
- **Styled Components** for styling
- **Zustand** for state management
- **Mock Data System** (for prototyping)

## 📱 Mock Users for Testing

The app includes several pre-configured mock users for easy testing:

| Email | Password | Name | City | Genres |
|-------|----------|------|------|--------|
| demo@xplor.com | demo123 | Demo User | Mexico City | Electronic, House, Techno |
| music@xplor.com | music123 | Music Lover | Guadalajara | Rock, Alternative, Indie |
| party@xplor.com | party123 | Party Enthusiast | Monterrey | Hip Hop, Funk, Soul |
| jazz@xplor.com | jazz123 | Jazz Fan | Mexico City | Jazz, Blues, Smooth Jazz |

You can also use the "Demo Login" button on the login/signup screens to quickly test the app.

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or later)
- Expo CLI (`npm install -g @expo/cli`)
- iOS Simulator (for iOS development)
- Android Studio (for Android development)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/YOUR_USERNAME/xplor.git
cd xplor
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Run on your preferred platform:
```bash
npm run ios     # iOS Simulator
npm run android # Android Emulator
npm run web     # Web browser
```

## 📱 Running on Mobile Devices

### iPhone (Recommended)
1. Install **Expo Go** from the App Store
2. Run `npx expo start --tunnel`
3. Scan the QR code with your iPhone camera
4. App opens directly on your phone!

### Android
1. Install **Expo Go** from Google Play Store
2. Run `npx expo start --tunnel`
3. Scan the QR code with Expo Go app

## 🎨 Design System

### Colors
- **Primary**: `#FF6B35` (Orange)
- **Background**: `#000` (Black)
- **Surface**: `#1a1a1a` (Dark Gray)
- **Text**: `#fff` (White)
- **Secondary Text**: `#8E8E93` (Gray)

### Typography
- **Titles**: Bold, 28-32px
- **Body**: Regular, 16px
- **Captions**: Regular, 14px

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   └── EventCard.tsx
├── navigation/          # Navigation configuration
│   ├── RootNavigator.tsx
│   ├── OnboardingStack.tsx
│   └── MainTabs.tsx
├── screens/             # App screens
│   ├── SplashScreen.tsx
│   ├── LoginScreen.tsx
│   ├── SignUpScreen.tsx
│   ├── DiscoverScreen.tsx
│   ├── SearchScreen.tsx
│   ├── FavoritesScreen.tsx
│   ├── ProfileScreen.tsx
│   ├── EventDetailsScreen.tsx
│   └── onboarding/
│       ├── SignUpStepScreen.tsx
│       ├── AddressStepScreen.tsx
│       └── GenreStepScreen.tsx
├── store/               # Zustand state management
│   └── index.ts
├── types/               # TypeScript type definitions
│   └── index.ts
├── utils/               # Utility functions
│   ├── firebase.ts
│   ├── mockData.ts
│   └── mockUsers.ts
└── assets/              # Images, fonts, etc.
```

## 🎯 Key Features Implementation

### Authentication Flow
- Splash screen with loading state
- Onboarding with 3 steps
- Login/Signup with social providers
- Secure session management

### Event Discovery
- Event cards with poster images
- Search and filter functionality
- Genre and city-based filtering
- Pull-to-refresh support

### State Management
- Zustand stores for auth and app state
- Persistent user preferences
- Real-time favorites management

### Navigation
- Stack navigation for auth flow
- Bottom tab navigation for main app
- Deep linking support

## 🔧 Development

### Building for Production

```bash
# Web
npx expo export --platform web

# iOS
npx expo build:ios

# Android
npx expo build:android
```

### Code Style
- TypeScript for type safety
- ESLint for code quality
- Prettier for code formatting

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Design inspiration from modern music event apps
- React Native community for excellent documentation
- Expo team for the amazing development platform

## 📞 Support

If you have any questions or need help, please:
- Open an issue on GitHub
- Check the documentation
- Contact the development team

---

**Made with ❤️ for music lovers everywhere** 🎵