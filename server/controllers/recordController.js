const Record = require("../models/Record");

const getRecords = async (_req, res) => {
  try {
    const records = await Record.find().sort({ createdAt: -1 });
    res.status(200).json(records);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch records" });
  }
};

const createRecord = async (req, res) => {
  try {
    const { name, email, age, city } = req.body;

    if (!name || !email || !age || !city) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const record = await Record.create({ name, email, age, city });
    res.status(201).json(record);
  } catch (error) {
    res.status(500).json({ message: "Failed to create record" });
  }
};

const updateRecord = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, age, city } = req.body;

    if (!name || !email || !age || !city) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const updated = await Record.findByIdAndUpdate(
      id,
      { name, email, age, city },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Record not found" });
    }

    res.status(200).json(updated);
  } catch (error) {
    res.status(500).json({ message: "Failed to update record" });
  }
};

const deleteRecord = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Record.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ message: "Record not found" });
    }

    res.status(200).json({ message: "Record deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete record" });
  }
};

module.exports = {
  getRecords,
  createRecord,
  updateRecord,
  deleteRecord,
};
