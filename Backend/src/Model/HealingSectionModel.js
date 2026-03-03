 import mongoose from "mongoose";

const healingSectionSchema = new mongoose.Schema(
  {
    sectionType: {
      type: String,
      enum: ["top", "bottom"],
      required: true,
      unique: true, // only one top & one bottom
    },

    title: {
      type: String,
      required: true,
    },

    paragraphs: [
      {
        type: String,
      },
    ],

    image: {
      type: String, // single image only
    },

    buttonText: String,
    buttonLink: String,
  },
  { timestamps: true }
);

export default mongoose.model("HealingSection", healingSectionSchema);