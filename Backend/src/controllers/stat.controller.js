import StatModel from "../Model/Stat.model.js";

/* ---------------- create stat ---------------- */
export const createStat = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "Please upload icon image",
      });
    }

    const { title, desc } = req.body;

    if (!title || !desc) {
      return res.status(400).json({
        message: "Title and description are required",
      });
    }

    const stat = await StatModel.create({
      title,
      desc,
      image: req.file.path,
    });

    res.status(201).json({
      message: "Stat created successfully",
      stat,
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};

/* ---------------- update  stat ---------------- */
export const updateStat = async (req, res) => {
  try {
    const { id } = req.params;

    const stat = await StatModel.findById(id);

    if (!stat) {
      return res.status(404).json({
        message: "Stat not found",
      });
    }

    stat.title = req.body.title || stat.title;
    stat.desc = req.body.desc || stat.desc;

    if (req.file) {
      stat.image = req.file.path;
    }

    await stat.save();

    res.status(200).json({
      message: "Stat updated successfully",
      stat,
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};

/* ---------------- Delete stat ---------------- */
export const deleteStat = async (req, res) => {
  try {
    const { id } = req.params;

    const stat = await StatModel.findById(id);

    if (!stat) {
      return res.status(404).json({
        message: "Stat not found",
      });
    }

    await stat.deleteOne();

    res.status(200).json({
      message: "Stat deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};


/* ---------------- GET ALL stat ---------------- */
export const getAllStats = async (req, res) => {
  try {
    const stats = await StatModel.find().sort({ createdAt: -1 });

    res.status(200).json(stats);
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};

