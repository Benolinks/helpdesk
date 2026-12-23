import { create } from "zustand";

export interface User {
  id: number;
  name: string;
  role: string;
  email: string;
  isAuthenticated: boolean | string;
  profileAvatar?: string | null;
  user: {
    id: number;
    name: string;
    role: string;
    email: string;
    profileAvatar?: string | null;
  };
}

export interface AuthState {
  user: User | null;
  setUser: (user: User | null) => void;
}

const useAuthStore = create<AuthState>((set) => ({
  user: null,

  setUser: (user) => set({ user }),
}));

export default useAuthStore;