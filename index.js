
const express = require("express");

const cookieParser = require("cookie-parser");

const cors = require("cors");

const app = express();

app.use(express.json());

app.use(cookieParser());

app.use(cors({
origin: true, credentials: true
}));


app.get("/", (req, res) => {   res.send("Welcome to HopeBridge API");
});

module.exports = { app };
