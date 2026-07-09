import { Schema, model, models } from "mongoose";

const stateSchema = new Schema(
  {
    country: { type: String, required: true, index: true },
    state: { type: String, required: true, index: true }
  },
  { timestamps: true }
);

stateSchema.index({ country: 1, state: 1 }, { unique: true });

export const StateModel = models.State || model("State", stateSchema);
