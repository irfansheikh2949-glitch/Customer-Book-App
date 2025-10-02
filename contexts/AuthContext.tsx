
import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
  login: (email: string, pass: string) => Promise<void>;
  signup: (name: string, email: string, pass: string) => Promise<void>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('currentUser');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (e) {
      console.error("Failed to parse user from localStorage", e);
    } finally {
      setLoading(false);
    }
  }, []);

  const login = async (email: string, pass: string) => {
    setLoading(true);
    setError(null);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      const storedUsers = JSON.parse(localStorage.getItem('users') || '[]');
      const storedPasswords = JSON.parse(localStorage.getItem('passwords') || '{}');

      const foundUser = storedUsers.find((u: User) => u.email === email);
      if (foundUser && storedPasswords[email] === pass) {
        setUser(foundUser);
        localStorage.setItem('currentUser', JSON.stringify(foundUser));
      } else {
        throw new Error('Invalid email or password');
      }
    } catch (e: any) {
      setError(e.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const signup = async (name: string, email: string, pass: string) => {
    setLoading(true);
    setError(null);
    try {
        // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      const storedUsers = JSON.parse(localStorage.getItem('users') || '[]');
      const storedPasswords = JSON.parse(localStorage.getItem('passwords') || '{}');

      if (storedUsers.some((u: User) => u.email === email)) {
        throw new Error('An account with this email already exists.');
      }

      const newUser: User = { id: `user_${Date.now()}`, name, email };
      storedUsers.push(newUser);
      storedPasswords[email] = pass;

      localStorage.setItem('users', JSON.stringify(storedUsers));
      localStorage.setItem('passwords', JSON.stringify(storedPasswords));
      
      setUser(newUser);
      localStorage.setItem('currentUser', JSON.stringify(newUser));
    } catch (e: any) {
      setError(e.message || 'Signup failed');
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('currentUser');
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, loading, error, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
