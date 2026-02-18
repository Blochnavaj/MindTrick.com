import LogoModel from "../Model/LogoModel.js";


// Upload / Update Logo
export const updateLogo = async (req, res) => {
  try {
    const logoUrl = req.file.path;

    let settings = await LogoModel.findOne();

    if (settings) {
      settings.logo = logoUrl;
      await settings.save();
    } else {
      settings = await LogoModel.create({ logo: logoUrl });
    }

    res.status(200).json({
      success: true,
      message: "Logo updated successfully",
      data: settings,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Logo
export const getLogo = async (req, res) => {
  try {
    const settings = await LogoModel.findOne();
    res.status(200).json(settings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};