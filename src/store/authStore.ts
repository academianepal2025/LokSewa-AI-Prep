'use client';

import { create } from 'zustand';
import { User as FirebaseUser } from 'firebase/auth';
import { UserDocument } from '@/types';

interface AuthState {
  user: FirebaseUser | null;
  userDoc: UserDocument | null;
  role: 'free' | 'premium' | 'admin';
  credits: number;
  setUser: (user: FirebaseUser | null, userDoc: UserDocument | null) => void;
  setCredits: (credits: number) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  userDoc: null,
  role: 'free',
  credits: 0,
  setUser: (user, userDoc) => set({ 
    user, 
    userDoc, 
    role: userDoc?.role || 'free' 
  }),
  setCredits: (credits) => set({ credits }),
}));
