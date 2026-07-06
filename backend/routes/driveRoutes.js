const express=require("express");
const {getDrives,getDriveById,createDrive,updateDrive,deleteDrive}=require("../controllers/driveController.js");
const authMiddleware = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

const router=express.Router();


router.get("/",getDrives);
router.get("/:id",getDriveById);
router.post(
    "/",
    authMiddleware,
    authorize("placement_officer"),
    createDrive
);

router.put(
    "/:id",
    authMiddleware,
    authorize("placement_officer"),
    updateDrive
);

router.delete(
    "/:id",
    authMiddleware,
    authorize("placement_officer"),
    deleteDrive
);

module.exports=router;