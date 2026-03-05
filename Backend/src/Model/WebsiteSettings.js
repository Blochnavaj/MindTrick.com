// models/WebsiteSettings.js

import mongoose from "mongoose";

const websiteSettingsSchema = new mongoose.Schema(
{
  topbarText: {
    type: String,
    default: ""
  },

  phonePrimary: {
    type: String,
    default: ""
  },

  phoneSecondary: {
    type: String,
    default: ""
  },

  email: {
    type: String,
    default: ""
  },

  availability: {
    type: String,
    default: ""
  },

  consultationCTA: {
    type: String,
    default: "Get Consultation"
  },

  web3FormsAccessKey: {
    type: String,
    default: ""
  },

  socialLinks: {
    facebook: { type: String, default: "" },
    instagram: { type: String, default: "" },
    linkedin: { type: String, default: "" },
    youtube: { type: String, default: "" }
  },

  whyChooseUs: {
    type: [String],
    default: []
  }

},
{ timestamps: true }
);

export default mongoose.model("WebsiteSettings", websiteSettingsSchema);