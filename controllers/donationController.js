const { db } = require("../db.js");
const createDonation = async (req, res) => {
try {
const { campaign_id, amount, message } = req.body;
if (!campaign_id || !amount) {
return res.status(400).json({ message: "Please provide a campaign and donation amount" });
}
if (!Number.isInteger(Number(campaign_id)) || Number(campaign_id) <= 0) {
return res.status(400).json({ message: "Invalid campaign" });
}
if (!Number.isFinite(Number(amount)) || Number(amount) <= 0) {
return res.status(400).json({ message: "Invalid donation amount" });
}
const [campaigns] = await db.query(
"SELECT id FROM campaigns WHERE id = ? AND status = 'approved'",
[campaign_id]
);
if (campaigns.length === 0) {
return res.status(404).json({ message: "Approved campaign not found" });
}
await db.query(
"INSERT INTO donations (donor_id, campaign_id, amount, message) VALUES (?, ?, ?, ?)",
[req.user.id, campaign_id, amount, message || null]
);
res.status(201).json({ message: "Donation submitted successfully" });
} catch (error) {
console.log(error);
res.status(500).json({ message: "Donation failed" });
}
};
const getDonationHistory = async (req, res) => {
try {
const [donations] = await db.query(
`SELECT donations.id, donations.amount, donations.message, donations.created_at,
campaigns.patient_id, campaigns.hospital_name, categories.name AS category
FROM donations
JOIN campaigns ON donations.campaign_id = campaigns.id
JOIN categories ON campaigns.category_id = categories.id
WHERE donations.donor_id = ?
ORDER BY donations.created_at DESC`,
[req.user.id]
);
res.json(donations);
} catch (error) {
console.log(error);
res.status(500).json({ message: "Could not get donation history" });
}
};
module.exports = { createDonation, getDonationHistory };