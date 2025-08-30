
import { fetchPantipThread } from "@/lib/pantip/thread";
import  redis from "@/lib/redis";

export async function GET(request: Request) {
  try {
    const treadId = new URL(request.url).searchParams.get("threadId");
   
    if (!treadId) {
      return Response.json(
        { error: "Missing threadId parameter" },
        { status: 400 }
      );
    }
    
    const threadKey = `thread:${treadId}`;
    const threadCache = await redis.getExistValue(threadKey);

    if (threadCache) {
      return Response.json(threadCache, { status: 200 });
    }

    const response = await fetchPantipThread(treadId);

    await redis.set({ key: threadKey, value: response, ttl: 60 * 60 }); // 1 hour

    return Response.json(response, { status: 200 });
  } catch (error) {
   if (error instanceof Error) {
     return Response.json({ error: error.message }, { status: 500 });
   }
  }
}
