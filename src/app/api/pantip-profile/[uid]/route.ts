import { getProfile } from "@/lib/pantip/profile";
import cache from "@/lib/redis";

export async function GET(
  request: Request,
  context: { params: Promise<{ uid: string }> }
) {
  try {
    const uid = (await context.params).uid;
    if (!uid) {
      throw new Error("User ID is required");
    }
    const profileKey = `profile:${uid}`;
    const cachedProfile = await cache.getExistValue(profileKey);
    if (cachedProfile) {
      return Response.json(cachedProfile, { status: 200 });
    }

    const profile_response = await getProfile(uid);
    await cache.set({ key: profileKey, value: profile_response, ttl: 60 * 60 }); // Cache for 1 hour

    return Response.json(profile_response, { status: 200 });

    // Fetch user profile data based on uid
  } catch (error) {
    if (error instanceof Error) {
      return Response.json({ error: error.message }, { status: 500 });
    }

    return Response.json({ error: "Unknown error" }, { status: 500 });
  }
}
