
const { db } = require("../db.js");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const register = async (req, res) => {
try {
const { username, email, password, role } = req.body;

if (!username || !email || !password || !role) {
return res.status(400).json({ message: "Please fill in all fields" });
}

if (role !== "patient" && role !== "donor") {
return res.status(400).json({ message: "Invalid role" });
}

const [users] = await db.query("SELECT id FROM users WHERE email = ?", [email]);

if (users.length > 0) {
return res.status(409).json({ message: "Email already registered" });
}

const hashedPassword = await bcrypt.hash(password, 10);

await db.query(
"INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, ?)",
[username, email, hashedPassword, role]
);

res.status(201).json({ message: "Account created successfully" });

} catch (error) {
console.log(error);
res.status(500).json({ message: "Registration failed" });
}
};

const login = async (req, res) => {
try {
const { email, password } = req.body;

if (!email || !password) {
return res.status(400).json({ message: "Please enter your email and password" });
}

const [users] = await db.query("SELECT * FROM users WHERE email = ?", [email]);

if (users.length === 0) {
return res.status(401).json({ message: "Invalid email or password" });
}

const user = users[0];

const passwordMatch = await bcrypt.compare(password, user.password);

if (!passwordMatch) {
return res.status(401).json({ message: "Invalid email or password" });
}

const token = jwt.sign(
{ id: user.id, role: user.role },
process.env.JWT_SECRET,
{ expiresIn: process.env.JWT_EXPIRES_IN || "1h" }
);

res.cookie("token", token, {
httpOnly: true,
secure: process.env.NODE_ENV === "production",
sameSite: "lax",
maxAge: 60 * 60 * 1000
});

res.status(200).json({
message: "Login successful",
user: {
id: user.id,
username: user.username,
email: user.email,
role: user.role
}
});

} catch (error) {
console.log(error);
res.status(500).json({ message: "Login failed" });
}
};

const logout = (req, res) => {
res.clearCookie("token", {
httpOnly: true,
secure: process.env.NODE_ENV === "production",
sameSite: "lax"
});

res.status(200).json({ message: "Logged out successfully" });
};

const updateAccount = async (req, res) => {
try {
const { username, email } = req.body;
if (!username || !email) {
return res.status(400).json({ message: "Please provide a username and email" });
}
const [users] = await db.query(
"SELECT id FROM users WHERE email = ? AND id != ?",
[email, req.user.id]
);

if (users.length > 0) {
return res.status(409).json({ message: "Email already registered" });
}
await db.query(
"UPDATE users SET username = ?, email = ? WHERE id = ?",
[username, email, req.user.id]
);
res.status(200).json({ message: "Account updated successfully" });
} catch (error) {
console.log(error);
res.status(500).json({ message: "Account update failed" });
}
};


module.exports = { register, login, logout, updateAccount };
