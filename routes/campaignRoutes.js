const express = require("express");
const router = express.Router();

const { submitCampaign, getPendingCampaigns, reviewCampaign, getApprovedCampaigns, getPatientCampaigns } = require("../controllers/campaignController.js");
const { authMiddleware, roleMiddleware } = require("../middlewares/authmiddleware.js");

router.post("/", authMiddleware, roleMiddleware("patient"), submitCampaign);
router.get("/my-campaigns", authMiddleware, roleMiddleware("patient"), getPatientCampaigns);
router.get("/approved", getApprovedCampaigns);
router.get("/pending", authMiddleware, roleMiddleware("admin"), getPendingCampaigns);
router.patch("/:id/review", authMiddleware, roleMiddleware("admin"), reviewCampaign);
module.exports = router;
