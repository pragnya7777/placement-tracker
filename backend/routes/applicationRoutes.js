const express = require("express");
const router = express.Router();

const {
    getApplications,
    getApplicationById,
    createApplication,
    updateApplication,
    deleteApplication
} = require("../controllers/applicationController");

const authMiddleware = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

router.get(
    "/",
    authMiddleware,
    authorize("student", "placement_officer"),
    getApplications
);

router.get(
    "/:id",
    authMiddleware,
    authorize("student", "placement_officer"),
    getApplicationById
);

router.post(
    "/",
    authMiddleware,
    authorize("student"),
    createApplication
);

router.patch(
    "/:id",
    authMiddleware,
    authorize("placement_officer"),
    updateApplication
);

router.delete(
    "/:id",
    authMiddleware,
    authorize("placement_officer"),
    deleteApplication
);

module.exports = router;