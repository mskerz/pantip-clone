import { getTabbarLabelProfile } from "@/lib/pantip/profile";
import redis from "@/lib/redis";
export async function GET(request: Request, ) {
  try {
   const cacheKey = "thread-user-filter"
   const cachedData = await redis.getExistValue(cacheKey);

   if (cachedData) {
     return Response.json(cachedData, { status: 200 });
   }

   const response = await getTabbarLabelProfile();

   await redis.set({ key: cacheKey, value: response, ttl: 60 * 60 * 24 * 7 });
   return Response.json(response, { status: 200 });
  } catch (error) {
    if (error instanceof Error) {
      return Response.json({ error: error.message }, { status: 500 });
    }

    return Response.json({ error: "Unknown error" }, { status: 500 });
  }
}
