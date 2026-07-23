const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");
const Company = require("../models/Company");

// Get all companies
router.get("/", async (req, res) => {
    try {
        const companies = await Company.find().sort({ name: 1 });
        res.status(200).json(companies);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Failed to fetch companies" });
    }
});

// Get company by ID
router.get("/:id", async (req, res) => {
    try {
        const company = await Company.findById(req.params.id);
        if (!company) {
            return res.status(404).json({ message: "Company not found" });
        }
        res.status(200).json(company);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Failed to fetch company" });
    }
});

// Create company (only PO)
router.post("/", authMiddleware, roleMiddleware("placement_officer"), async (req, res) => {
    try {
        const { name, description, industry, location } = req.body;
        const company = await Company.create({
            name,
            description,
            industry,
            location
        });
        res.status(201).json(company);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Failed to create company" });
    }
});

// Update company (only PO)
router.put("/:id", authMiddleware, roleMiddleware("placement_officer"), async (req, res) => {
    try {
        const company = await Company.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!company) {
            return res.status(404).json({ message: "Company not found" });
        }
        res.status(200).json(company);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Failed to update company" });
    }
});

// Delete company (only PO)
router.delete("/:id", authMiddleware, roleMiddleware("placement_officer"), async (req, res) => {
    try {
        const company = await Company.findByIdAndDelete(req.params.id);
        if (!company) {
            return res.status(404).json({ message: "Company not found" });
        }
        res.status(200).json({ message: "Company deleted successfully" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Failed to delete company" });
    }
});

module.exports = router;