import mongoose from "mongoose";

const educationSchema = new mongoose.Schema({
  title: { type: String },
  institute: { type: String },
});

const doctorSchema = new mongoose.Schema(
  {
    name: { type: String },
    designation: { type: String },
    experience: { type: String },
    fee: { type: String },
    languages: { type: String },
    availability: { type: String },

    about1: { type: String },
    about2: { type: String },

    phone: { type: String },
    email: { type: String },
    location: { type: String },

    image: { type: String }, // Cloudinary URL

    specializations: [{ type: String }],

    education: [educationSchema],
  },
  { timestamps: true }
);

export default mongoose.model("Doctor", doctorSchema);