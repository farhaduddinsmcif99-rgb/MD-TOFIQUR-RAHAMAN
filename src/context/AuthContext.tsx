import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { UserProfile } from '../types';

interface AuthContextType {
  user: { id: string } | null;
  profile: UserProfile | null;
  loading: boolean;
  login: (username: string, password?: string) => Promise<void>;
  signup: (username: string, password?: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({ 
  user: null, 
  profile: null, 
  loading: true,
  login: async () => {},
  signup: async () => {},
  logout: () => {}
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<{ id: string } | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUserId = localStorage.getItem('hype27_user_id');
    if (savedUserId) {
      setUser({ id: savedUserId });
      fetchProfile(savedUserId);
    } else {
      setLoading(false);
    }
  }, []);

  async function fetchProfile(uid: string) {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('uid', uid)
        .single();

      if (error) {
        console.error('Error fetching profile:', error);
        logout();
      } else {
        setProfile(data as UserProfile);
      }
    } finally {
      setLoading(false);
    }
  }

  const signup = async (username: string, password?: string) => {
    setLoading(true);
    try {
      // Check if username exists
      const { data: existingUser } = await supabase
        .from('profiles')
        .select('uid')
        .eq('username', username.toLowerCase())
        .single();

      if (existingUser) {
        throw new Error('Username already taken');
      }

      const uid = crypto.randomUUID();
      const isAdmin = username.toLowerCase() === 'admin';
      
      const newProfile: UserProfile = {
        uid,
        username: username.toLowerCase(),
        password: password || '', // In a real app, hash this!
        displayName: username,
        bio: isAdmin ? 'Platform Administrator' : 'Feeling the Hype.',
        profileImage: '',
        bannerImage: '',
        followersCount: 0,
        followingCount: 0,
        hypeScore: isAdmin ? 9999 : 0,
        badges: isAdmin ? ['Admin'] : ['New Joiner'],
        mood: '🔥 Hype',
        status: 'online',
        createdAt: new Date().toISOString(),
      };

      const { error: insertError } = await supabase.from('profiles').insert([newProfile]);
      if (insertError) throw insertError;

      localStorage.setItem('hype27_user_id', uid);
      setUser({ id: uid });
      setProfile(newProfile);
    } finally {
      setLoading(false);
    }
  };

  const login = async (username: string, password?: string) => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('username', username.toLowerCase())
        .single();

      if (error || !data) {
        throw new Error('User not found');
      }

      if (password && data.password !== password) {
        throw new Error('Incorrect password');
      }

      localStorage.setItem('hype27_user_id', data.uid);
      setUser({ id: data.uid });
      setProfile(data as UserProfile);
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('hype27_user_id');
    setUser(null);
    setProfile(null);
  };

  return (
    <AuthContext.Provider value={{ user, profile, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
