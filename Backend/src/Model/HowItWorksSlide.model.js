 import mongoose from "mongoose";

const howItWorkSlideSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    image: {
      type: String,
       default :" ",
    },
    order: {
      type: Number,
      default: 0,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

const HowItWorksSlide = mongoose.model(
  "HowItWorksSlide",
  howItWorkSlideSchema
);

export default HowItWorksSlide;
