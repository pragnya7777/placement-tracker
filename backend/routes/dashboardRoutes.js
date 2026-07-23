const express = require("express");
const router = express.Router();

const authMiddleWare = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

const {
    getStudentDashboard,
    getOfficerDashboard,
} = require("../controllers/dashboardController");

router.get(
    "/student",
    authMiddleWare,
    authorize("student"),
    getStudentDashboard
);

router.get(
    "/officer",
    authMiddleWare,
    authorize("placement_officer"),
    getOfficerDashboard
);

module.exports = router;