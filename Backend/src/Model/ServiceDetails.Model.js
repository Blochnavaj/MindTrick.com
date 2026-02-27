import mongoose from 'mongoose';


const serviceDetailsSchema = new mongoose.Schema({
     title: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      required: true,
    },
    description1: {
      type: String,
      required: true,
    },
    description2: {
      type: String,
      required: true,
    },
}, {timestamps: true});

export default mongoose.model("serviceDetails", serviceDetailsSchema);