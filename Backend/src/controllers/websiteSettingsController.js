// controllers/websiteSettingsController.js

import WebsiteSettings from "../Model/WebsiteSettings.js";


// GET Website Settings
export const getWebsiteSettings = async (req, res) => {
  try {

    let settings = await WebsiteSettings.findOne();

    if (!settings) {
      settings = await WebsiteSettings.create({});
    }

    res.status(200).json({
      success: true,
      data: settings
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};



// UPDATE Website Settings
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
      success: true,
      message: "Website settings updated successfully",
      data: settings
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};