import { ProjectImageModel } from "@/models/ProjectImage";
import { connectToDatabase, isDatabaseUnavailableError, logDatabaseError } from "@/lib/mongodb";
import { createProjectImageResponse } from "@/lib/project-image-response";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(_request: Request, context: RouteContext) {
  const { id } = await context.params;
  try {
    await connectToDatabase();
    const image = await ProjectImageModel.findOne({ projectId: id })
      .select("dataUrl")
      .lean()
      .exec();
    if (!image) return new Response(null, { status: 404 });
    return createProjectImageResponse(image.dataUrl, "no-store");
  } catch (error) {
    if (isDatabaseUnavailableError(error)) {
      logDatabaseError(error, "loading a public project image");
      return Response.json({ error: "Project image storage is unavailable." }, { status: 503 });
    }
    console.error("Failed to load a project image.", error);
    return Response.json({ error: "Unable to load the project image." }, { status: 500 });
  }
}
