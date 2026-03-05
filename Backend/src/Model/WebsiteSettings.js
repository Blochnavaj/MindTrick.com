// models/WebsiteSettings.js

import mongoose from "mongoose";

const websiteSettingsSchema = new mongoose.Schema(
  {
    topbarText: {
      type: String,
    },

    phonePrimary: String,
    phoneSecondary: String,
    email: String,

    availability: String,

    socialLinks: {
      facebook: String,
      instagram: String,
      linkedin: String,
      youtube: String,
    },

    whyChooseUs: [String],

    consultationCTA: String,
  },
  { timestamps: true }
);

export default mongoose.model("WebsiteSettings", websiteSettingsSchema);