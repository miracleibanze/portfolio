import { model, models, Schema } from "mongoose";
import type { PortfolioAssetId } from "@/lib/portfolio-asset-urls";

type PortfolioAssetRecord = {
  assetId: PortfolioAssetId;
  dataUrl: string;
};

const PortfolioAssetSchema = new Schema<PortfolioAssetRecord>(
  {
    assetId: {
      type: String,
      enum: ["profile-image", "resume"],
      required: true,
      unique: true,
    },
    dataUrl: { type: String, required: true, maxlength: 7_500_000 },
  },
  { timestamps: true, versionKey: false, collection: "PortfolioAssets" },
);

export const PortfolioAssetModel =
  models.PortfolioAsset ??
  model<PortfolioAssetRecord>("PortfolioAsset", PortfolioAssetSchema);
