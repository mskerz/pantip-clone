import { getUserTopics } from "@/lib/pantip/profile";
import cache from "@/lib/redis";

interface TopicContext {
   params: Promise<{ uid: string }>;
}

// http://localhost:3000/api/pantip-profile/[uid]/topics
export async function GET( request: Request, context: TopicContext) {
 try {
    const {uid} = await context.params;

    const cacheKey = `userTopics:${uid}`;
    const cached = await cache.getExistValue(cacheKey);

    if (cached) {
        return new Response(JSON.stringify(cached), { status: 200 });
    }


    const response = await getUserTopics(uid);
    await cache.set({ key: cacheKey, value: response, ttl: 60 * 30 });
    
    return new Response(JSON.stringify(response), { status: 200 });
 } catch (error) {
     return new Response(JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error"}), { status: 500 });
 }
}
