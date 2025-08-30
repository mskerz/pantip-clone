import { User } from "@/interface/user";
import { create } from "zustand";

interface UserState {
  user: User | null;
  isLoading: boolean;
  error?: string;
  setLoading: (isLoading: boolean) => void;
  setError?: (error: string | null) => void;
  setUser: (user: User | null) => void;
}

const prepareUser: User = {
  id: "6748989",
  name: "สมาชิกหมายเลข 6748989",
  avatar: "https://p.ptcdn.info/818/014/000/6748989_16762362510363_l.jpg",
  followers: 0,
  following: 0,
};

export const userStore = create<UserState>()((set) => ({
  user: null,
  isLoading: false,
  error: undefined,
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error: error || undefined }),
  setUser: (user: User | null) => set({ user }),
}));
