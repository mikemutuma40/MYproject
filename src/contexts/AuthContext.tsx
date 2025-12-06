import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type UserRole = 'student' | 'parent' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  parentId?: string;
  completedLessons: number[];
  unlockedLevels: number[];
  badges: string[];
  coins: number;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  getGreeting: () => string;
  getAllUsers: () => User[];
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users database
const mockUsers: Record<string, User & { password: string }> = {
  'efua@treasure.com': {
    id: '1',
    name: 'Efua',
    email: 'efua@treasure.com',
    password: 'parent123',
    role: 'parent',
    completedLessons: [],
    unlockedLevels: [],
    badges: [],
    coins: 0,
  },
  'price@treasure.com': {
    id: '2',
    name: 'Price Yeboah',
    email: 'price@treasure.com',
    password: 'student123',
    role: 'student',
    parentId: '1',
    completedLessons: [1],
    unlockedLevels: [1, 2],
    badges: ['first_lesson', 'quiz_master'],
    coins: 150,
  },
  'janice@treasure.com': {
    id: '3',
    name: 'Janice Serwaah',
    email: 'janice@treasure.com',
    password: 'student123',
    role: 'student',
    parentId: '1',
    completedLessons: [1, 2],
    unlockedLevels: [1, 2, 3],
    badges: ['first_lesson', 'quiz_master', 'story_lover'],
    coins: 280,
  },
  'naan@treasure.com': {
    id: '4',
    name: 'Naan Yaw',
    email: 'naan@treasure.com',
    password: 'student123',
    role: 'student',
    parentId: '1',
    completedLessons: [1, 2, 3, 4],
    unlockedLevels: [1, 2, 3, 4, 5],
    badges: ['first_lesson', 'quiz_master', 'story_lover', 'game_champion'],
    coins: 450,
  },
  'admin@treasure.com': {
    id: '0',
    name: 'Administrator',
    email: 'admin@treasure.com',
    password: 'admin123',
    role: 'admin',
    completedLessons: [],
    unlockedLevels: [],
    badges: [],
    coins: 0,
  },
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('treasure_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    const foundUser = mockUsers[email.toLowerCase()];
    if (foundUser && foundUser.password === password) {
      const { password: _, ...userWithoutPassword } = foundUser;
      setUser(userWithoutPassword);
      localStorage.setItem('treasure_user', JSON.stringify(userWithoutPassword));
      return true;
    }
    return false;
  };

  const getAllUsers = (): User[] => {
    return Object.values(mockUsers).map(({ password: _p, ...rest }) => rest as User);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('treasure_user');
  };

  const getGreeting = (): string => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout, getGreeting, getAllUsers }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
