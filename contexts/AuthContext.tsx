'use client';

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { User, AuthState } from '@/types';

interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Demo credentials
const DEMO_CREDENTIALS = [
  { email: 'admin@brewnest.cafe', password: 'admin123', name: 'Admin User', role: 'admin' as const },
  { email: 'owner@brewnest.cafe', password: 'owner123', name: 'Café Owner', role: 'owner' as const },
  { email: 'staff@brewnest.cafe', password: 'staff123', name: 'Staff Member', role: 'staff' as const },
];

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('cafe_admin_user');
      if (stored) {
        try {
          const user = JSON.parse(stored) as User;
          return { user, isAuthenticated: true, isLoading: false };
        } catch {
          localStorage.removeItem('cafe_admin_user');
        }
      }
    }
    return { user: null, isAuthenticated: false, isLoading: false };
  });

  const login = useCallback(async (email: string, password: string): Promise<boolean> => {
    setState(prev => ({ ...prev, isLoading: true }));
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));

    const credential = DEMO_CREDENTIALS.find(
      c => c.email === email && c.password === password
    );

    if (credential) {
      const user: User = {
        id: `user-${credential.role}`,
        name: credential.name,
        email: credential.email,
        role: credential.role,
      };
      if (typeof window !== 'undefined') {
        localStorage.setItem('cafe_admin_user', JSON.stringify(user));
      }
      setState({ user, isAuthenticated: true, isLoading: false });
      return true;
    }

    setState(prev => ({ ...prev, isLoading: false }));
    return false;
  }, []);

  const logout = useCallback(() => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('cafe_admin_user');
    }
    setState({ user: null, isAuthenticated: false, isLoading: false });
  }, []);

  return (
    <AuthContext.Provider value={{ ...state, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextType {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
