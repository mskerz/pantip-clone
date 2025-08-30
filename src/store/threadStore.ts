import { Thread } from "@/interface/pantip";
import { create } from "zustand";


interface ThreadState {
    threads: Thread[];
    setThreads: (threads: Thread[]) => void;
    
     
}


 
export const useThreadStore = create<ThreadState>((set) => ({
    threads: [],
    setThreads: (threads) => set({ threads }),
   
}));