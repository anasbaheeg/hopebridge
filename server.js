
const { app } = require("./index.js");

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

app.listen(3000, () => {
console.log("HopeBridge server is running");
});

} catch (error) {
console.log(error);
process.exit(1);
}
}

startServer();

