import { TagInfo } from "@/interface/tag";
import { useQuery } from "@tanstack/react-query";

export const useGetTagQuery = (tag: string) => {
    return useQuery<TagInfo, Error>({
        queryKey: ['tag', tag],
        queryFn: async () => {
            const res = await fetch(`/api/pantip-tag/${tag}`);
            return res.json();
        },
    });
};