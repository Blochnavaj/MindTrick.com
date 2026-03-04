import GallerySettings from "../Model/GallerySettingsModel.js";

// CREATE OR UPDATE
export const saveGallerySettings = async (req, res) => {
  try {
    const { title, description } = req.body;

    let settings = await GallerySettings.findOne();

    if (settings) {
      settings.title = title;
      settings.description = description;
      await settings.save();
    } else {
      settings = await GallerySettings.create({ title, description });
    }

    res.status(200).json({ success: true, data: settings });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET
export const getGallerySettings = async (req, res) => {
  try {
    const settings = await GallerySettings.findOne();
    res.status(200).json({ success: true, data: settings });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};