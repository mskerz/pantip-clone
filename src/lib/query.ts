import { ThreadFilter } from './../interface/thread-filter';
import { Thread, UserTopic } from "@/interface/pantip";
import { Profile } from "@/interface/profile";
import { useQuery } from "@tanstack/react-query";

export const useThreadDetailQuery = (threadId: string) => {
  return useQuery<Thread, Error>({
    queryKey: ["thread", threadId],
    staleTime: 1000 * 60 * 5, // 5 minutes
    queryFn: async () => {
      const response = await fetch(`/api/pantip-thread?threadId=${threadId}`);
      if (!response.ok) {
        throw new Error("Failed to fetch thread");
      }
      const data: Thread = await response.json();
      return data;
    },
  });
};

export const useProfileQuery = (uid: string) => {
  return useQuery<Profile, Error>({
    queryKey: ["profile", uid],
    staleTime: 1000 * 60 * 5, // 5 minutes
    queryFn: async () => {
      const response = await fetch(`/api/pantip-profile/${uid}`);
      if (!response.ok) {
        throw new Error("Failed to fetch profile");
      }
      const data = await response.json();
      return data;
    },
  });
}





export const useUserTopicThreadQuery = (uid: string) => {
  return useQuery<UserTopic[], Error>({
    queryKey: ["userTopics", uid],
    staleTime: 1000 * 60 * 5, // 5 minutes
    queryFn: async () => {
      const response = await fetch(`/api/pantip-profile/${uid}/topics`);
      if (!response.ok) {
        throw new Error("Failed to fetch user topic threads");
      }
      const data = await response.json();
      return data;
    },
  });
};
