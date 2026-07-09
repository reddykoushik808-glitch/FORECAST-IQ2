import { Schema, model, models } from "mongoose";

const countrySchema = new Schema(
  {
    name: { type: String, required: true, index: true },
    code: { type: String, required: true },
    flag: { type: String, required: true }
  },
  { timestamps: true }
);

export const CountryModel = models.Country || model("Country", countrySchema);
