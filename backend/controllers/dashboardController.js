const Application = require("../models/Application");
const User = require("../models/User");
const Company = require("../models/Company");
const Drive = require("../models/Drive");

async function getStudentDashboard(req, res) {
    try {
        const applications = await Application.find({
            student: req.user.id
        })
            .populate("student", "name email role")
            .populate({
                path: "drive",
                populate: {
                    path: "company",
                    select: "name website location"
                }
            })
            .sort({ appliedDate: -1 });

        res.status(200).json({
            totalApplications: applications.length,
            applied: applications.filter(app => app.status === "Applied").length,
            oa: applications.filter(app => app.status === "OA").length,
            interview: applications.filter(app => app.status === "Interview").length,
            hr: applications.filter(app => app.status === "HR").length,
            offer: applications.filter(app => app.status === "Offer").length,
            rejected: applications.filter(app => app.status === "Rejected").length,
            recentApplications: applications.slice(0, 5)
        });

    } catch (err) {
        console.error(err);

        res.status(500).json({
            message: "Failed to retrieve dashboard"
        });
    }
}

async function getOfficerDashboard(req, res) {
    try {

        const totalStudents = await User.countDocuments({
            role: "student"
        });

        const totalCompanies = await Company.countDocuments();

        const totalDrives = await Drive.countDocuments();

        const totalApplications = await Application.countDocuments();

        const recentApplications = await Application.find()
            .populate("student", "name email role")
            .populate({
                path: "drive",
                populate: {
                    path: "company",
                    select: "name website location"
                }
            })
            .sort({ appliedDate: -1 })
            .limit(5);

        res.status(200).json({
            totalStudents,
            totalCompanies,
            totalDrives,
            totalApplications,
            recentApplications
        });

    } catch (err) {
        console.error(err);

        res.status(500).json({
            message: "Failed to retrieve dashboard"
        });
    }
}

module.exports = {
    getStudentDashboard,
    getOfficerDashboard
};