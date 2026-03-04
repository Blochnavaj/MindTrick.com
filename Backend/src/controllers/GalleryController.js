 import Gallery from "../Model/GalleryModel.js";
import cloudinary from "../Config/cloudinary.js";

// MULTIPLE IMAGE UPLOAD
export const addGalleryImages = async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: "Images are required" });
    }

    const images = req.files.map((file) => ({
      image: file.path,
      public_id: file.filename,
    }));

    await Gallery.insertMany(images);

    res.status(201).json({
      success: true,
      message: "Images uploaded successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET ALL
export const getAllGalleryImages = async (req, res) => {
  try {
    const images = await Gallery.find().sort({ createdAt: 1 });
    res.status(200).json({ success: true, data: images });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE
export const deleteGalleryImage = async (req, res) => {
  try {
    const { id } = req.params;

    const image = await Gallery.findById(id);
    if (!image) return res.status(404).json({ message: "Not found" });

    await cloudinary.uploader.destroy(image.public_id);
    await Gallery.findByIdAndDelete(id);

    res.status(200).json({ success: true });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};