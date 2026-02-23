import mongoose from "mongoose";

const faqSchema = new mongoose.Schema(
  {
    question: {
      type: String,
      required: true,
      trim: true,
    },
    answer: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      enum: ["left", "right"],
      default: "right",
    },
  },
  { timestamps: true }
);

export default mongoose.model("FAQ", faqSchema);