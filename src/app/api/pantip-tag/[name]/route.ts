import { getTag } from "@/lib/pantip/tag";

interface TagContext {
  params: Promise<{ name: string }>;
}
export async function GET(req: Request, context: TagContext) {
  try {
    const { name } = await context.params;
    const response = await getTag(name);
    return Response.json(response, { status: 200 });
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    );
  }
}
