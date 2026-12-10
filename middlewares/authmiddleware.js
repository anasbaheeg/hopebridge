const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
const token = req.cookies.token;

if (!token) {
return res.status(401).json({ message: "Please log in first" });
}

try {
const decoded = jwt.verify(token, process.env.JWT_SECRET);
req.user = decoded;
next();

} catch (error) {
return res.status(401).json({ message: "Invalid or expired token" });
}
};

const roleMiddleware = (role) => {
return (req, res, next) => {
if (req.user.role !== role) {
return res.status(403).json({ message: "Access denied" });
}

next();
};
};

module.exports = { authMiddleware, roleMiddleware };