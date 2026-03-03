import mongoose from "mongoose";

const missionSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      default: "Our Mission",
    },
    description: {
      type: String,
      required: true,
    },
    images: [
      {
        type: String, // Cloudinary image URL
      },
    ],
  },
  { timestamps: true }
);

const Mission = mongoose.model("Mission", missionSchema);

export default Mission;