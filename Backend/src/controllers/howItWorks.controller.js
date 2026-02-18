 import HowItWorksSlide from "../Model/HowItWorksSlide.model.js";

/* CREATE */
export const createSlide = async (req, res) => {
  try {
    const slide = await HowItWorksSlide.create({
      title: req.body.title || "New Slide",
      description: req.body.description || "Description",
      order: req.body.order || 0,
    });

    res.status(201).json(slide);
  } catch (err) {
    console.error("CREATE ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};


/* READ */
export const getSlides = async (req, res) => {
  try {
    const slides = await HowItWorksSlide.find({ isActive: true }).sort({
      order: 1,
    });

    res.json(slides);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* UPDATE */
export const updateSlide = async (req, res) => {
  try {
    const updatedData = {
      title: req.body.title,
      description: req.body.description,
      order: req.body.order,
    };

    if (req.file) {
      updatedData.image = req.file.path;
    }

    const slide = await HowItWorksSlide.findByIdAndUpdate(
      req.params.id,
      updatedData,
      { new: true }
    );

    res.json(slide);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* DELETE */
export const deleteSlide = async (req, res) => {
  try {
    await HowItWorksSlide.findByIdAndDelete(req.params.id);
    res.json({ message: "Slide deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
