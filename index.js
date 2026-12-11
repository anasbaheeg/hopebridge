const authRoutes = require("./routes/authRoutes.js");
const donationRoutes = require("./routes/donationRoutes.js");
const campaignRoutes = require("./routes/campaignRoutes.js");

const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use(cors({
origin: true,
credentials: true
}));

app.use("/api/auth", authRoutes);
app.use("/api/campaigns", campaignRoutes);
app.use("/api/donations", donationRoutes);
app.get("/", (req, res) => {
res.send("Welcome to HopeBridge API");
});

const categoryRoutes = require("./routes/categoryRoutes.js");
app.use("/api/categories", categoryRoutes);

module.exports = { app };