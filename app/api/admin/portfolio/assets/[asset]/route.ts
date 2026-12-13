import { hasAdminSession } from "@/lib/admin-auth";
import {
  connectToDatabase,
  isDatabaseUnavailableError,
  logDatabaseError,
} from "@/lib/mongodb";
import {
  isPortfolioAssetId,
  portfolioAssetMaxBytes,
} from "@/lib/portfolio-asset-urls";
import {
  createPortfolioAssetDataUrl,
  createPortfolioAssetResponse,
} from "@/lib/portfolio-asset-storage";
import { PortfolioAssetModel } from "@/models/PortfolioAsset";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type RouteContext = {
  params: Promise<{ asset: string }>;
};

export async function GET(_request: Request, context: RouteContext) {
  if (!(await hasAdminSession())) {
    return Response.json({ error: "Unauthorized." }, { status: 401 });
  }
  const { asset } = await context.params;
  if (!isPortfolioAssetId(asset)) {
    return Response.json({ error: "Portfolio asset not found." }, { status: 404 });
  }

  try {
    await connectToDatabase();
    const record = await PortfolioAssetModel.findOne({ assetId: asset })
      .select("dataUrl")
      .lean()
      .exec();
    if (!record) return new Response(null, { status: 404 });
    return createPortfolioAssetResponse(
      record.dataUrl,
      asset,
      "private, no-store",
    );
  } catch (error) {
    if (isDatabaseUnavailableError(error)) {
      logDatabaseError(error, "loading a private portfolio asset");
      return Response.json({ error: "MongoDB is unavailable." }, { status: 503 });
    }
    console.error("Failed to load a private portfolio asset.", error);
    return Response.json(
      { error: "Unable to load the portfolio asset." },
      { status: 500 },
    );
  }
}

export async function HEAD(_request: Request, context: RouteContext) {
  if (!(await hasAdminSession())) return new Response(null, { status: 401 });
  const { asset } = await context.params;
  if (!isPortfolioAssetId(asset)) return new Response(null, { status: 404 });

  try {
    await connectToDatabase();
    return new Response(null, {
      status: (await PortfolioAssetModel.exists({ assetId: asset })) ? 200 : 404,
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    if (isDatabaseUnavailableError(error)) {
      logDatabaseError(error, "checking for a portfolio asset");
      return new Response(null, { status: 503 });
    }
    console.error("Failed to check for a portfolio asset.", error);
    return new Response(null, { status: 500 });
  }
}

export async function POST(request: Request, context: RouteContext) {
  if (!(await hasAdminSession())) {
    return Response.json({ error: "Unauthorized." }, { status: 401 });
  }
  const { asset } = await context.params;
  if (!isPortfolioAssetId(asset)) {
    return Response.json({ error: "Portfolio asset not found." }, { status: 404 });
  }

  const contentLengthHeader = request.headers.get("content-length");
  const contentLength = Number(contentLengthHeader);
  if (
    contentLengthHeader &&
    Number.isFinite(contentLength) &&
    contentLength > portfolioAssetMaxBytes[asset] + 65536
  ) {
    return Response.json(
      { error: `File must be ${asset === "resume" ? "5" : "2"} MB or smaller.` },
      { status: 413 },
    );
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return Response.json(
      { error: "Upload must use multipart form data." },
      { status: 400 },
    );
  }
  const file = formData.get("file");
  if (!file || typeof file === "string") {
    return Response.json({ error: "Choose a file to upload." }, { status: 400 });
  }
  if (file.size === 0) {
    return Response.json({ error: "The selected file is empty." }, { status: 400 });
  }
  if (file.size > portfolioAssetMaxBytes[asset]) {
    return Response.json(
      { error: `File must be ${asset === "resume" ? "5" : "2"} MB or smaller.` },
      { status: 413 },
    );
  }

  let dataUrl: string | null;
  try {
    dataUrl = await createPortfolioAssetDataUrl(file, asset);
  } catch (error) {
    console.error("Failed to read the uploaded portfolio asset.", error);
    return Response.json(
      { error: "Unable to read the uploaded file." },
      { status: 400 },
    );
  }
  if (!dataUrl) {
    return Response.json(
      {
        error:
          asset === "resume"
            ? "Upload a valid PDF file."
            : "Upload a valid JPEG, PNG, or WebP image.",
      },
      { status: 400 },
    );
  }

  try {
    await connectToDatabase();
    await PortfolioAssetModel.findOneAndUpdate(
      { assetId: asset },
      { $set: { dataUrl } },
      { upsert: true, runValidators: true, returnDocument: "after" },
    ).exec();
    return Response.json({ uploaded: true });
  } catch (error) {
    if (isDatabaseUnavailableError(error)) {
      logDatabaseError(error, "saving an uploaded portfolio asset");
      return Response.json(
        { error: "MongoDB is unavailable. The file was not saved." },
        { status: 503 },
      );
    }
    console.error("Failed to save an uploaded portfolio asset.", error);
    return Response.json(
      { error: "Unable to save the uploaded file." },
      { status: 500 },
    );
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  if (!(await hasAdminSession())) {
    return Response.json({ error: "Unauthorized." }, { status: 401 });
  }
  const { asset } = await context.params;
  if (!isPortfolioAssetId(asset)) {
    return Response.json({ error: "Portfolio asset not found." }, { status: 404 });
  }

  try {
    await connectToDatabase();
    await PortfolioAssetModel.deleteOne({ assetId: asset }).exec();
    return Response.json({ deleted: true });
  } catch (error) {
    if (isDatabaseUnavailableError(error)) {
      logDatabaseError(error, "deleting a portfolio asset");
      return Response.json(
        { error: "MongoDB is unavailable. The file was not deleted." },
        { status: 503 },
      );
    }
    console.error("Failed to delete a portfolio asset.", error);
    return Response.json(
      { error: "Unable to delete the portfolio asset." },
      { status: 500 },
    );
  }
}
