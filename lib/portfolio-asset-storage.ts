import { createProjectImageDataUrl } from "@/lib/project-images";
import type { PortfolioAssetId } from "@/lib/portfolio-asset-urls";

export async function createPortfolioAssetDataUrl(
  file: File,
  assetId: PortfolioAssetId,
): Promise<string | null> {
  if (assetId === "profile-image") {
    return createProjectImageDataUrl(file);
  }
  if (file.type !== "application/pdf") return null;

  const bytes = Buffer.from(await file.arrayBuffer());
  if (bytes.length < 5 || bytes.toString("ascii", 0, 5) !== "%PDF-") {
    return null;
  }
  return `data:application/pdf;base64,${bytes.toString("base64")}`;
}

export function createPortfolioAssetResponse(
  dataUrl: string,
  assetId: PortfolioAssetId,
  cacheControl: string,
  disposition: "attachment" | "inline" = "inline",
): Response {
  const match = dataUrl.match(
    /^data:(image\/(?:jpeg|png|webp)|application\/pdf);base64,([A-Za-z0-9+/]+={0,2})$/,
  );
  if (
    !match ||
    (assetId === "resume"
      ? match[1] !== "application/pdf"
      : !match[1].startsWith("image/"))
  ) {
    throw new Error("Stored portfolio asset has an invalid data URL.");
  }

  const headers = new Headers({
    "Cache-Control": cacheControl,
    "Content-Type": match[1],
    "X-Content-Type-Options": "nosniff",
  });
  if (assetId === "resume") {
    headers.set("Content-Disposition", `${disposition}; filename="resume.pdf"`);
  }

  return new Response(Buffer.from(match[2], "base64"), { headers });
}
