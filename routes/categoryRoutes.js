const express = require("express");
const router = express.Router();

const { createCategory, getCategories} = require("../controllers/categoryController.js");
const { authMiddleware, roleMiddleware } = require("../middlewares/authmiddleware.js");

router.get("/", getCategories);
router.post("/", authMiddleware, roleMiddleware("admin"), createCategory);

module.exports = router;
