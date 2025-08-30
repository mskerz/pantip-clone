// src/store/sidebarStore.ts
import { create } from "zustand";

interface SidebarState {
  isOpen: boolean;
  setOpen: (open: boolean) => void;
}

export const useSidebarStore = create<SidebarState>((set) => ({
  isOpen: true, // default, will override from prop
  setOpen: (open) => set({ isOpen: open }),
}));
