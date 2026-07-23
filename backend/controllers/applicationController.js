const Application = require("../models/Application");
const Drive = require("../models/Drive");
const path = require("path");

async function getApplications(req, res) {
  try {
    let applications;
    if (req.user.role === "student") {
      applications = await Application.find({ student: req.user.id })
        .populate({
          path: "drive",
          populate: { path: "company" }
        });
    } else {
      applications = await Application.find()
        .populate({
          path: "drive",
          populate: { path: "company" }
        })
        .populate("student");
    }
    res.status(200).json(applications);
  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "Could not retrieve applications"
    });
  }
}

async function getApplicationById(req, res) {
  try {
    const application = await Application.findById(req.params.id)
      .populate({
        path: "drive",
        populate: { path: "company" }
      })
      .populate("student");
    if (!application) {
      return res.status(404).json({
        message: "Application not found"
      });
    }
    res.status(200).json(application);
  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "Failed to fetch application"
    });
  }
}

async function createApplication(req, res) {
  try {
    const { driveId } = req.body;
    const drive = await Drive.findById(driveId);
    if (!drive) {
      return res.status(404).json({
        message: "Drive not found"
      });
    }
    const currentDate = new Date();
    const deadlineDate = new Date(drive.deadline);
    if (currentDate > deadlineDate) {
      return res.status(400).json({
        message: "Application deadline has passed. Cannot apply for this drive."
      });
    }
    const existingApplication = await Application.findOne({
      student: req.user.id,
      drive: driveId
    });
    if (existingApplication) {
      return res.status(400).json({
        message: "You have already applied for this drive"
      });
    }
    let resumePath = "";
    let resumeFileName = "";
    if (req.file) {
      resumePath = `/uploads/${req.file.filename}`;
      resumeFileName = req.file.originalname;
    }
    const application = await Application.create({
      student: req.user.id,
      drive: driveId,
      resume: resumePath,
      resumeFileName: resumeFileName
    });
    const populatedApplication = await Application.findById(application._id)
      .populate({
        path: "drive",
        populate: { path: "company" }
      })
      .populate("student");
    res.status(201).json({
      message: "Application submitted successfully",
      application: populatedApplication
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "Failed to create application"
    });
  }
}

async function updateApplicationStatus(req, res) {
  try {
    const { status } = req.body;
    const application = await Application.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    )
    .populate({
      path: "drive",
      populate: { path: "company" }
    })
    .populate("student");
    if (!application) {
      return res.status(404).json({
        message: "Application not found"
      });
    }
    res.status(200).json(application);
  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "Failed to update application status"
    });
  }
}

async function deleteApplication(req, res) {
  try {
    const application = await Application.findByIdAndDelete(req.params.id);
    if (!application) {
      return res.status(404).json({
        message: "Application not found"
      });
    }
    res.status(200).json({
      message: "Application deleted successfully"
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "Failed to delete application"
    });
  }
}

module.exports = {
  getApplications,
  getApplicationById,
  createApplication,
  updateApplicationStatus,
  deleteApplication
};