const { authMiddleware } = require("../middlewares/authMiddleware.js");
const express = require("express");

const router = express.Router();

const {
register,
login,
logout,
updateAccount
} = require("../controllers/authController.js");

router.post("/register", register);

router.post("/login", login);

router.post("/logout", logout);

router.get("/check", authMiddleware, (req, res) => {
res.status(200).json({
message: "You are logged in",
user: req.user
});
});
router.put("/account", authMiddleware, updateAccount);
module.exports = router;