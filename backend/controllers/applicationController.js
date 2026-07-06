const Application = require("../models/Application");
const User = require("../models/User");
const Drive = require("../models/Drive");

async function getApplications(req, res) {
    try {
        let applications;
        if(req.user.role==="student"){
            applications = await Application.find({student: req.user.id}).populate("student","name email role").populate({
            path:"drive",
            populate:{
                path:"company",
                select:"name website location"
            }
        });

        }
        else{
        applications = await Application.find().populate("student","name email role").populate({
            path:"drive",
            populate:{
                path:"company",
                select:"name website location"
            }
        });}

        res.status(200).json(applications);

    } catch (err) {
        console.error(err);

        res.status(500).json({
            message: "Failed to retrieve applications"
        });
    }
}

async function getApplicationById(req, res) {
    try {
        const application = await Application.findById(req.params.id).populate("student","name email role").populate({
            path:"drive",
            populate:{
                path:"company",
                select:"name website location"
            }
        });

        if (!application) {
            return res.status(404).json({
                message: "Application not found"
            });
        }
        if (req.user.role === "student") {
            if(application.student.toString() !== req.user.id){
                return res.status(403).json({
                    message: "Access denied"
                });
            }
        }

        res.status(200).json(application);

    } catch (err) {
        console.error(err);

        res.status(500).json({
            message: "Failed to retrieve application"
        });
    }
}

async function createApplication(req, res) {
    try {

        const student = await User.findById(req.user.id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        const drive = await Drive.findById(req.body.drive);

        if (!drive) {
            return res.status(404).json({
                message: "Drive not found"
            });
        }

        const existingApplication = await Application.findOne({
            student: req.user.id,
            drive: req.body.drive
        });

        if (existingApplication) {
            return res.status(409).json({
                message: "Student has already applied for this drive"
            });
        }

        const application = await Application.create({
            student:req.user.id,
            drive: req.body.drive,
            resume: req.body.resume
        });

        res.status(201).json(application);

    } catch (err) {
        console.error(err);

        res.status(500).json({
            message: "Failed to create application"
        });
    }
}

async function updateApplication(req, res) {
    try {

        const application = await Application.findByIdAndUpdate(
            req.params.id,
            {
                status: req.body.status
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!application) {
            return res.status(404).json({
                message: "Application not found"
            });
        }

        res.status(200).json(application);

    } catch (err) {
        console.error(err);

        res.status(500).json({
            message: "Failed to update application"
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
    updateApplication,
    deleteApplication
};