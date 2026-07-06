const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

const {
  getCompanies,getCompanyById,createCompany,updateCompany,deleteCompany
}=require("../controllers/companyController.js");

router.get("/", getCompanies);

router.get("/:id", getCompanyById);

router.post(
    "/",
    authMiddleware,
    authorize("placement_officer"),
    createCompany
);

router.put(
    "/:id",
    authMiddleware,
    authorize("placement_officer"),
    updateCompany
);

router.delete(
    "/:id",
    authMiddleware,
    authorize("placement_officer"),
    deleteCompany
);

module.exports=router;