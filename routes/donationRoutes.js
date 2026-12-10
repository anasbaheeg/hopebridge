const express = require("express");
const router = express.Router();
const { createDonation, getDonationHistory } = 
require("../controllers/donationController.js");
const { authMiddleware, roleMiddleware } = require("../middlewares/authmiddleware.js");
router.post("/", authMiddleware, roleMiddleware("donor"), createDonation);
router.get("/history", authMiddleware, roleMiddleware("donor"), getDonationHistory);
module.exports = router;