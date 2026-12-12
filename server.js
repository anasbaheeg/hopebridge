const { app } = require("./index.js");
const https = require("https");
const fs = require("fs");
const {
db,
createUserTable,
createCategoryTable,
createCampaignTable,
createDonationTable
} = require("./db.js");
async function startServer() {
try {
await db.query(createUserTable);
await db.query(createCategoryTable);
await db.query(createCampaignTable);
await db.query(createDonationTable);
const options = {
key: fs.readFileSync("./certificates/localhost+2-key.pem"),
cert: fs.readFileSync("./certificates/localhost+2.pem")
};
const PORT = process.env.PORT || 3000;
https.createServer(options, app).listen(PORT, "0.0.0.0", () => {
console.log("HopeBridge HTTPS server is running");
});
} catch (error) {
console.log(error);
process.exit(1);
}
}
startServer();
