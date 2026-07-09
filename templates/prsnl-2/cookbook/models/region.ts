import { Schema, model, models } from "mongoose";

const regionSchema = new Schema(
  {
    country: { type: String, required: true, index: true },
    state: { type: String, required: true, index: true },
    region: { type: String, required: true, index: true }
  },
  { timestamps: true }
);

regionSchema.index({ country: 1, state: 1, region: 1 }, { unique: true });

export const RegionModel = models.Region || model("Region", regionSchema);
