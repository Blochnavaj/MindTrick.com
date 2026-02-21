import Service from '../Model/Service.model.js'

export const createService = async (req, res) => {
  try {
    if (!req.file)
      return res.status(400).json({ message: "Please upload icon" });

    const service = await Service.create({
      title: req.body.title,
      icon: req.file.path,
    });

    res.status(201).json(service);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/* ---------------- GET ALL SERVICES ---------------- */

export const getServices = async (req, res) => {
  try {
    const services = await Service.find().sort({ createdAt: -1 });
    res.json(services);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/* ---------------- UPDATE SERVICE ---------------- */

export const updateService = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service)
      return res.status(404).json({ message: "Service not found" });

    if (req.file) {
      service.icon = req.file.path;
    }

    service.title = req.body.title || service.title;

    await service.save();

    res.json(service);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/* ---------------- DELETE SERVICE ---------------- */

export const deleteService = async (req, res) => {
  try {
    await Service.findByIdAndDelete(req.params.id);
    res.json({ message: "Service deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};