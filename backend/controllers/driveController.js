const Drive = require("../models/Drive.js");
const Company = require("../models/Company.js");

async function getDrives(req, res) {
  try {
    const drives = await Drive.find().populate("company");
    res.status(200).json(drives);
  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "Could not retrieve drives list"
    });
  }
}

async function getDriveById(req, res) {
  try {
    const drive = await Drive.findById(req.params.id).populate("company");
    if (!drive) {
      return res.status(404).json({
        message: "Could not find the Drive"
      });
    }
    res.status(200).json(drive);
  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "Failed to fetch the Drive by id"
    });
  }
}

async function createDrive(req, res) {
  try {
    const company = await Company.findById(req.body.company);
    if (!company) {
      return res.status(404).json({
        message: "Could not find the Company"
      });
    }
    const drive = await Drive.create(req.body);
    const populatedDrive = await Drive.findById(drive._id).populate("company");
    if (!populatedDrive) {
      return res.status(500).json({
        message: "Failed to retrieve created drive"
      });
    }
    res.status(201).json(drive);
  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "Failed to create a Drive profile"
    });
  }
}

async function updateDrive(req, res) {
  try {
    if (req.body.company) {
      const company = await Company.findById(req.body.company);
      if (!company) {
        return res.status(404).json({
          message: "Could not find the Company"
        });
      }
    }
    const drive = await Drive.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );
    if (!drive) {
      return res.status(404).json({
        message: "Drive not found" 
      });
    }
    res.status(200).json(drive);
  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "Failed to update Drive"
    });
  }
}

async function deleteDrive(req, res) {
  try {
    const drive = await Drive.findByIdAndDelete(req.params.id);
    if (!drive) {
      return res.status(404).json({
        message: "Drive not found"
      });
    }
    res.status(200).json({
      message: "Drive deleted successfully"
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "Failed to delete Drive"
    });
  }
}

module.exports = {
  getDrives,
  getDriveById,
  createDrive,
  updateDrive,
  deleteDrive
};