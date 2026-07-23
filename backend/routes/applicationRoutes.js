const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const {
    getApplications,
    getApplicationById,
    createApplication,
    updateApplicationStatus,
    deleteApplication
} = require("../controllers/applicationController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/')
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, 'resume-' + uniqueSuffix + path.extname(file.originalname));
    }
});

const fileFilter = (req, file, cb) => {
    const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (allowedTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error('Only PDF, DOC, and DOCX files are allowed'), false);
    }
};

const upload = multer({
    storage: storage,
    limits: {
        fileSize: 5 * 1024 * 1024
    },
    fileFilter: fileFilter
});

router.get("/", authMiddleware, getApplications);
router.get("/:id", authMiddleware, getApplicationById);
router.post("/", authMiddleware, upload.single('resume'), createApplication);
router.put("/:id/status", authMiddleware, roleMiddleware("placement_officer"), updateApplicationStatus);
router.delete("/:id", authMiddleware, roleMiddleware("placement_officer"), deleteApplication);

module.exports = router;