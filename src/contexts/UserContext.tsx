import React, { createContext, useContext, useState, ReactNode } from 'react';

export type UserRole = 'student' | 'professional' | 'freelancer' | 'employer' | null;

export interface User {
  id: string;
  email: string;
  fullName: string;
  headline: string;
  location: string;
  role: UserRole;
  profileCompletion: number;
  avatar?: string;
}

interface UserContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  selectedRole: UserRole;
  setSelectedRole: (role: UserRole) => void;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  updateProfile: (updates: Partial<User>) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [selectedRole, setSelectedRole] = useState<UserRole>(null);

  const isAuthenticated = user !== null;

  const login = async (email: string, password: string) => {
    // Simulated login
    const mockUser: User = {
      id: '1',
      email,
      fullName: 'Alex Johnson',
      headline: 'Software Engineer',
      location: 'San Francisco, CA',
      role: selectedRole,
      profileCompletion: 45,
    };
    setUser(mockUser);
  };

  const logout = () => {
    setUser(null);
    setSelectedRole(null);
  };

  const updateProfile = (updates: Partial<User>) => {
    if (user) {
      setUser({ ...user, ...updates });
    }
  };

  return (
    <UserContext.Provider
      value={{
        user,
        setUser,
        selectedRole,
        setSelectedRole,
        isAuthenticated,
        login,
        logout,
        updateProfile,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
