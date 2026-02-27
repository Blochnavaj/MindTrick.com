import Service from "../Model/ServiceDetails.Model.js";


// CREATE
export const createService = async (req, res) => {
  try {
    const { title, description1, description2 } = req.body;

    const newService = new Service({
      title,
      description1,
      description2,
      image: req.file?.path,
    });

    await newService.save();

    res.status(201).json({
      success: true,
      message: "Service Created Successfully",
      data: newService,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


// GET ALL (Latest First)
export const getAllServices = async (req, res) => {
  try {
    const services = await Service.find().sort({ createdAt: 1 });

    res.status(200).json({
      success: true,
      data: services,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


// UPDATE
export const updateService = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description1, description2 } = req.body;

    const updatedData = {
      title,
      description1,
      description2,
    };

    if (req.file) {
      updatedData.image = req.file.path;
    }

    const service = await Service.findByIdAndUpdate(id, updatedData, {
      new: true,
    });

    res.status(200).json({
      success: true,
      message: "Service Updated",
      data: service,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


// DELETE
export const deleteService = async (req, res) => {
  try {
    const { id } = req.params;

    await Service.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "Service Deleted",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};