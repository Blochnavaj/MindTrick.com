// controllers/websiteSettingsController.js

import WebsiteSettings from "../Model/WebsiteSettings.js";


// GET settings
export const getWebsiteSettings = async (req, res) => {
  try {
    const settings = await WebsiteSettings.findOne();
    res.status(200).json(settings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// UPDATE settings
export const updateWebsiteSettings = async (req, res) => {
  try {
    let settings = await WebsiteSettings.findOne();

    if (!settings) {
      settings = new WebsiteSettings(req.body);
    } else {
      Object.assign(settings, req.body);
    }

    await settings.save();

    res.status(200).json({
      message: "Website settings updated successfully",
      settings,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};