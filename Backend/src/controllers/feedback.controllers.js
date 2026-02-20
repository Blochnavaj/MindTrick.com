 import feedbackModel from "../Model/feedback.model.js";

/* ---------------- Create Feedback---------------- */
export const createFeedback = async (req, res) => {
  try {
    const { name, text } = req.body;

    if (!name || !text) {
      return res.status(400).json({
        message: "Name and Feedback text are required",
      });
    }

    const feedback = await feedbackModel.create({ name, text });

    res.status(201).json({
      message: "Feedback created successfully",
      feedback,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/* ---------------- update Feedback ---------------- */
export const updateFeedback = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, text } = req.body;

    const feedback = await feedbackModel.findByIdAndUpdate(
      id,
      { name, text },
      { new: true }
    );

    if (!feedback) {
      return res.status(404).json({ message: "Feedback not found" });
    }

    res.status(200).json({
      message: "Feedback updated successfully",
      feedback,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/* ---------------- Delete Feedback ---------------- */
export const deleteFeedback = async (req, res) => {
  try {
    const { id } = req.params;

    const feedback = await feedbackModel.findByIdAndDelete(id);

    if (!feedback) {
      return res.status(404).json({ message: "Feedback not found" });
    }

    res.status(200).json({
      message: "Feedback deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/* ----------------  Get ALL Feedback---------------- */
export const getAllFeedback = async (req, res) => {
  try {
    const feedback = await feedbackModel.find().sort({ _id: -1 });

    res.status(200).json(feedback);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};