import { User } from '@/types';

export interface MockUser extends User {
  password: string;
}

export const mockUsers: MockUser[] = [
  {
    id: '1',
    email: 'demo@xplor.com',
    name: 'Demo User',
    password: 'demo123',
    city: 'Mexico City',
    neighborhood: 'Roma Norte',
    favoriteGenres: ['Electronic', 'House', 'Techno'],
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  },
  {
    id: '2',
    email: 'music@xplor.com',
    name: 'Music Lover',
    password: 'music123',
    city: 'Guadalajara',
    neighborhood: 'Centro',
    favoriteGenres: ['Rock', 'Alternative', 'Indie'],
    createdAt: new Date('2024-01-02'),
    updatedAt: new Date('2024-01-02'),
  },
  {
    id: '3',
    email: 'party@xplor.com',
    name: 'Party Enthusiast',
    password: 'party123',
    city: 'Monterrey',
    neighborhood: 'San Pedro',
    favoriteGenres: ['Hip Hop', 'Funk', 'Soul'],
    createdAt: new Date('2024-01-03'),
    updatedAt: new Date('2024-01-03'),
  },
  {
    id: '4',
    email: 'jazz@xplor.com',
    name: 'Jazz Fan',
    password: 'jazz123',
    city: 'Mexico City',
    neighborhood: 'Polanco',
    favoriteGenres: ['Jazz', 'Blues', 'Smooth Jazz'],
    createdAt: new Date('2024-01-04'),
    updatedAt: new Date('2024-01-04'),
  },
];

// Helper functions for mock authentication
export const findUserByEmail = (email: string): MockUser | undefined => {
  return mockUsers.find(user => user.email.toLowerCase() === email.toLowerCase());
};

export const findUserById = (id: string): MockUser | undefined => {
  return mockUsers.find(user => user.id === id);
};

export const createUser = (email: string, password: string, name: string): MockUser => {
  const newUser: MockUser = {
    id: (mockUsers.length + 1).toString(),
    email,
    name,
    password,
    city: '',
    neighborhood: '',
    favoriteGenres: [],
    createdAt: new Date(),
    updatedAt: new Date(),
  };
  
  mockUsers.push(newUser);
  return newUser;
};

export const updateUser = (id: string, updates: Partial<User>): MockUser | null => {
  const userIndex = mockUsers.findIndex(user => user.id === id);
  if (userIndex === -1) return null;
  
  mockUsers[userIndex] = {
    ...mockUsers[userIndex],
    ...updates,
    updatedAt: new Date(),
  };
  
  return mockUsers[userIndex];
};

export const authenticateUser = (email: string, password: string): MockUser | null => {
  const user = findUserByEmail(email);
  if (user && user.password === password) {
    return user;
  }
  return null;
};
