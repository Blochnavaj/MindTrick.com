import Mission from "../Model/MissionModel.js";

// GET
export const getMission = async (req, res) => {
  try {
    const mission = await Mission.findOne();
    res.status(200).json(mission);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// CREATE / UPDATE
export const updateMission = async (req, res) => {
  try {
    let mission = await Mission.findOne();

    const { title, description } = req.body;

    // Multiple images
    const uploadedImages = req.files?.map((file) => file.path) || [];

    if (!mission) {
      mission = new Mission({
        title,
        description,
        images: uploadedImages,
      });
    } else {
      mission.title = title || mission.title;
      mission.description = description || mission.description;

      // If admin uploads new images → replace old images
      if (uploadedImages.length > 0) {
        mission.images = uploadedImages;
      }
    }

    await mission.save();

    res.status(200).json({
      success: true,
      message: "Mission updated successfully",
      mission,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};