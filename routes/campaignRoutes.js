const express = require("express");
const router = express.Router();

const { submitCampaign } = require("../controllers/campaignController.js");
const { authMiddleware, roleMiddleware } = require("../middlewares/authmiddleware.js");

router.post("/", authMiddleware, roleMiddleware("patient"), submitCampaign);

module.exports = router;