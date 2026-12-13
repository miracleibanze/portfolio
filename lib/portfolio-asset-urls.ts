export type PortfolioAssetId = "profile-image" | "resume";

export const portfolioAssetMaxBytes: Record<PortfolioAssetId, number> = {
  "profile-image": 2 * 1024 * 1024,
  resume: 5 * 1024 * 1024,
};

export function isPortfolioAssetId(value: string): value is PortfolioAssetId {
  return value === "profile-image" || value === "resume";
}

export function getPortfolioAssetUrl(
  assetId: PortfolioAssetId,
  admin = false,
): string {
  const base = admin ? "/api/admin/portfolio/assets" : "/api/portfolio/assets";
  return `${base}/${assetId}`;
}
