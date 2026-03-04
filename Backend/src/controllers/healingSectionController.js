 import HealingSection from "../Model/HealingSectionModel.js";

// CREATE OR UPDATE (UPSERT)
export const createHealingSection = async (req, res) => {
  try {
    const { sectionType, title, paragraphs, buttonText, buttonLink } = req.body;

    if (!sectionType || !title) {
      return res.status(400).json({ message: "Section type and title required" });
    }

    // If image uploaded
    const imageUrl = req.file ? req.file.path : null;

    const existingSection = await HealingSection.findOne({ sectionType });

    if (existingSection) {
      // UPDATE
      existingSection.title = title;
      existingSection.paragraphs = paragraphs
        ? JSON.parse(paragraphs)
        : existingSection.paragraphs;

      existingSection.buttonText = buttonText;
      existingSection.buttonLink = buttonLink;

      if (imageUrl) {
        existingSection.image = imageUrl;
      }

      const updated = await existingSection.save();
      return res.json(updated);
    }

    // CREATE
    const newSection = await HealingSection.create({
      sectionType,
      title,
      paragraphs: paragraphs ? JSON.parse(paragraphs) : [],
      image: imageUrl,
      buttonText,
      buttonLink,
    });

    res.status(201).json(newSection);

  } catch (error) {
    console.log("Healing Section Error:", error);
    res.status(500).json({ message: error.message });
  }
};


// GET ALL
export const getHealingSections = async (req, res) => {
  try {
    const sections = await HealingSection.find();
    res.json(sections);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// DELETE
export const deleteHealingSection = async (req, res) => {
  try {
    await HealingSection.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted Successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};