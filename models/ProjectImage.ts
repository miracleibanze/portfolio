import { model, models, Schema } from "mongoose";

type ProjectImageRecord = {
  projectId: string;
  dataUrl: string;
};

const ProjectImageSchema = new Schema<ProjectImageRecord>(
  {
    projectId: { type: String, required: true, unique: true },
    dataUrl: { type: String, required: true, maxlength: 3_000_000 },
  },
  { timestamps: true, versionKey: false, collection: "ProjectImages" },
);

export const ProjectImageModel =
  models.ProjectImage ?? model<ProjectImageRecord>("ProjectImage", ProjectImageSchema);
