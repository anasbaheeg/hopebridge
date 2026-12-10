const { authMiddleware } = require("../middlewares/authMiddleware.js");
const express = require("express");

const router = express.Router();

const {
register,
login,
logout
} = require("../controllers/authController.js");

router.post("/register", register);

router.post("/login", login);

router.post("/logout", logout);

module.exports = router;
router.get("/check", authMiddleware, (req, res) => {
res.status(200).json({
message: "You are logged in",
user: req.user
});
});