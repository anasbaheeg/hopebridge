const express = require("express");
const router = express.Router();

const { createCategory } = require("../controllers/categoryController.js");
const { authMiddleware, roleMiddleware } = require("../middlewares/authmiddleware.js");

router.post("/", authMiddleware, roleMiddleware("admin"), createCategory);

module.exports = router;