import { hasAdminSession } from "@/lib/admin-auth";
import { connectToDatabase, isDatabaseUnavailableError, logDatabaseError } from "@/lib/mongodb";
import { createProjectImageResponse } from "@/lib/project-image-response";
import { createProjectImageDataUrl, maxProjectImageBytes } from "@/lib/project-images";
import { PortfolioModel } from "@/models/Portfolio";
import { ProjectImageModel } from "@/models/ProjectImage";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type RouteContext = {
  params: Promise<{ id: string }>;
};

async function findImage(projectId: string) {
  return ProjectImageModel.findOne({ projectId })
    .select("dataUrl")
    .lean()
    .exec();
}

async function projectExists(projectId: string) {
  return PortfolioModel.exists({ _id: "main", "projects.id": projectId });
}

export async function GET(_request: Request, context: RouteContext) {
  if (!(await hasAdminSession())) {
    return Response.json({ error: "Unauthorized." }, { status: 401 });
  }
  const { id } = await context.params;

  try {
    await connectToDatabase();
    const image = await findImage(id);
    if (!image) return new Response(null, { status: 404 });
    return createProjectImageResponse(image.dataUrl, "private, no-store");
  } catch (error) {
    if (isDatabaseUnavailableError(error)) {
      logDatabaseError(error, "loading an admin project image");
      return Response.json({ error: "MongoDB is unavailable." }, { status: 503 });
    }
    console.error("Failed to load an admin project image.", error);
    return Response.json({ error: "Unable to load the project image." }, { status: 500 });
  }
}

export async function HEAD(_request: Request, context: RouteContext) {
  if (!(await hasAdminSession())) return new Response(null, { status: 401 });
  const { id } = await context.params;

  try {
    await connectToDatabase();
    return new Response(null, {
      status: (await ProjectImageModel.exists({ projectId: id })) ? 200 : 404,
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    if (isDatabaseUnavailableError(error)) {
      logDatabaseError(error, "checking for an admin project image");
      return new Response(null, { status: 503 });
    }
    console.error("Failed to check for an admin project image.", error);
    return new Response(null, { status: 500 });
  }
}

export async function POST(request: Request, context: RouteContext) {
  if (!(await hasAdminSession())) {
    return Response.json({ error: "Unauthorized." }, { status: 401 });
  }
  const { id } = await context.params;

  if (!id || id.length > 100) {
    return Response.json({ error: "Project ID is invalid." }, { status: 400 });
  }

  const contentLengthHeader = request.headers.get("content-length");
  const contentLength = Number(contentLengthHeader);
  if (
    contentLengthHeader &&
    Number.isFinite(contentLength) &&
    contentLength > maxProjectImageBytes + 65536
  ) {
    return Response.json({ error: "Image must be 2 MB or smaller." }, { status: 413 });
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return Response.json({ error: "Upload must use multipart form data." }, { status: 400 });
  }
  const file = formData.get("image");
  if (!file || typeof file === "string") {
    return Response.json({ error: "Choose an image to upload." }, { status: 400 });
  }
  if (file.size === 0) {
    return Response.json({ error: "The selected image is empty." }, { status: 400 });
  }
  if (file.size > maxProjectImageBytes) {
    return Response.json({ error: "Image must be 2 MB or smaller." }, { status: 413 });
  }

  let dataUrl: string | null;
  try {
    dataUrl = await createProjectImageDataUrl(file);
  } catch (error) {
    console.error("Failed to read the uploaded project image.", error);
    return Response.json({ error: "Unable to read the uploaded image." }, { status: 400 });
  }
  if (!dataUrl) {
    return Response.json(
      { error: "Upload a valid JPEG, PNG, or WebP image." },
      { status: 400 },
    );
  }

  try {
    await connectToDatabase();
    if (!(await projectExists(id))) {
      return Response.json({ error: "Project not found. Save it before uploading an image." }, { status: 404 });
    }
    await ProjectImageModel.findOneAndUpdate(
      { projectId: id },
      { $set: { dataUrl } },
      { upsert: true, runValidators: true, returnDocument: "after" },
    ).exec();
    return Response.json({ uploaded: true });
  } catch (error) {
    if (isDatabaseUnavailableError(error)) {
      logDatabaseError(error, "saving an uploaded project image");
      return Response.json({ error: "MongoDB is unavailable. The image was not saved." }, { status: 503 });
    }
    console.error("Failed to save an uploaded project image.", error);
    return Response.json({ error: "Unable to save the project image." }, { status: 500 });
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  if (!(await hasAdminSession())) {
    return Response.json({ error: "Unauthorized." }, { status: 401 });
  }
  const { id } = await context.params;

  try {
    await connectToDatabase();
    if (!(await projectExists(id))) {
      return Response.json({ error: "Project not found." }, { status: 404 });
    }

    await PortfolioModel.updateOne(
      { _id: "main", "projects.id": id },
      { $set: { "projects.$.imageUrl": "" } },
    ).exec();
    await ProjectImageModel.deleteOne({ projectId: id }).exec();
    return Response.json({ deleted: true });
  } catch (error) {
    if (isDatabaseUnavailableError(error)) {
      logDatabaseError(error, "deleting a project image");
      return Response.json({ error: "MongoDB is unavailable. The image was not deleted." }, { status: 503 });
    }
    console.error("Failed to delete a project image.", error);
    return Response.json({ error: "Unable to delete the project image." }, { status: 500 });
  }
}
