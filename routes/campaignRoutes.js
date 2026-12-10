const express = require("express");
const router = express.Router();

const { submitCampaign, getPendingCampaigns, reviewCampaign } = require("../controllers/campaignController.js");
const { authMiddleware, roleMiddleware } = require("../middlewares/authmiddleware.js");

router.post("/", authMiddleware, roleMiddleware("patient"), submitCampaign);
router.get("/pending", authMiddleware, roleMiddleware("admin"), getPendingCampaigns);
router.patch("/:id/review", authMiddleware, roleMiddleware("admin"), reviewCampaign);
module.exports = router;