import {
  connectToDatabase,
  isDatabaseUnavailableError,
  logDatabaseError,
} from "@/lib/mongodb";
import { isPortfolioAssetId } from "@/lib/portfolio-asset-urls";
import { createPortfolioAssetResponse } from "@/lib/portfolio-asset-storage";
import { PortfolioAssetModel } from "@/models/PortfolioAsset";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type RouteContext = {
  params: Promise<{ asset: string }>;
};

export async function GET(_request: Request, context: RouteContext) {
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
      "no-store",
      asset === "resume" ? "attachment" : "inline",
    );
  } catch (error) {
    if (isDatabaseUnavailableError(error)) {
      logDatabaseError(error, "loading a public portfolio asset");
      return Response.json(
        { error: "Portfolio asset storage is unavailable." },
        { status: 503 },
      );
    }
    console.error("Failed to load a public portfolio asset.", error);
    return Response.json(
      { error: "Unable to load the portfolio asset." },
      { status: 500 },
    );
  }
}
