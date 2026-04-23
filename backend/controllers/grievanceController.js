const Grievance = require("../models/Grievance");

// POST /api/grievances - Create grievance
const createGrievance = async (req, res) => {
  const { title, description, category } = req.body;

  try {
    const grievance = await Grievance.create({
      title,
      description,
      category,
      user: req.user.id,
    });
    res.status(201).json(grievance);
  } catch (error) {
    res.status(500).json({ message: "Error creating grievance.", error: error.message });
  }
};

// GET /api/grievances - Get all grievances of logged-in student
const getGrievances = async (req, res) => {
  try {
    const grievances = await Grievance.find({ user: req.user.id }).sort({ date: -1 });
    res.json(grievances);
  } catch (error) {
    res.status(500).json({ message: "Error fetching grievances.", error: error.message });
  }
};

// GET /api/grievances/search?title=xyz - Search grievance by title
const searchGrievance = async (req, res) => {
  const { title } = req.query;

  try {
    const grievances = await Grievance.find({
      user: req.user.id,
      title: { $regex: title, $options: "i" }, // case-insensitive search
    });
    res.json(grievances);
  } catch (error) {
    res.status(500).json({ message: "Error searching grievances.", error: error.message });
  }
};

// GET /api/grievances/:id - Get single grievance
const getGrievanceById = async (req, res) => {
  try {
    const grievance = await Grievance.findById(req.params.id);

    if (!grievance) {
      return res.status(404).json({ message: "Grievance not found." });
    }

    // Make sure it belongs to the logged-in user
    if (grievance.user.toString() !== req.user.id) {
      return res.status(403).json({ message: "Unauthorized access." });
    }

    res.json(grievance);
  } catch (error) {
    res.status(500).json({ message: "Error fetching grievance.", error: error.message });
  }
};

// PUT /api/grievances/:id - Update grievance
const updateGrievance = async (req, res) => {
  try {
    const grievance = await Grievance.findById(req.params.id);

    if (!grievance) {
      return res.status(404).json({ message: "Grievance not found." });
    }

    if (grievance.user.toString() !== req.user.id) {
      return res.status(403).json({ message: "Unauthorized access." });
    }

    const updated = await Grievance.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: "Error updating grievance.", error: error.message });
  }
};

// DELETE /api/grievances/:id - Delete grievance
const deleteGrievance = async (req, res) => {
  try {
    const grievance = await Grievance.findById(req.params.id);

    if (!grievance) {
      return res.status(404).json({ message: "Grievance not found." });
    }

    if (grievance.user.toString() !== req.user.id) {
      return res.status(403).json({ message: "Unauthorized access." });
    }

    await Grievance.findByIdAndDelete(req.params.id);
    res.json({ message: "Grievance deleted successfully." });
  } catch (error) {
    res.status(500).json({ message: "Error deleting grievance.", error: error.message });
  }
};

module.exports = {
  createGrievance,
  getGrievances,
  searchGrievance,
  getGrievanceById,
  updateGrievance,
  deleteGrievance,
};
