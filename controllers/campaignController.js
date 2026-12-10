const { db } = require("../db.js");

const submitCampaign = async (req, res) => {
try {
const { category_id, hospital_name, goal_amount, story } = req.body;

if (!category_id || !hospital_name || !goal_amount || !story) {
return res.status(400).json({ message: "Please fill in all fields" });
}

if (!Number.isInteger(Number(category_id)) || Number(category_id) <= 0) {
return res.status(400).json({ message: "Invalid category" });
}

if (!Number.isFinite(Number(goal_amount)) || Number(goal_amount) <= 0) {
return res.status(400).json({ message: "Invalid funding goal" });
}

const [categories] = await db.query(
"SELECT id FROM categories WHERE id = ?",
[category_id]
);

if (categories.length === 0) {
return res.status(404).json({ message: "Category not found" });
}

await db.query(
"INSERT INTO campaigns (patient_id, category_id, hospital_name, goal_amount, story) VALUES (?, ?, ?, ?, ?)",
[req.user.id, category_id, hospital_name, goal_amount, story]
);

res.status(201).json({ message: "Campaign submitted for review" });

} catch (error) {
console.log(error);
res.status(500).json({ message: "Campaign submission failed" });
}
};

const getPendingCampaigns = async (req, res) => {
try {
const [campaigns] = await db.query(
"SELECT campaigns.id, users.username AS patient_name, categories.name AS category, campaigns.hospital_name, campaigns.goal_amount, campaigns.story, campaigns.created_at FROM campaigns JOIN users ON campaigns.patient_id = users.id JOIN categories ON campaigns.category_id = categories.id WHERE campaigns.status = 'pending'"
);

res.status(200).json(campaigns);

} catch (error) {
console.log(error);
res.status(500).json({ message: "Failed to get pending campaigns" });
}
};
const reviewCampaign = async (req, res) => {
try {
const { status, admin_notes } = req.body;
const campaignId = req.params.id;

if (status !== "approved" && status !== "rejected") {
return res.status(400).json({ message: "Invalid review status" });
}

const [campaigns] = await db.query(
"SELECT id FROM campaigns WHERE id = ? AND status = 'pending'",
[campaignId]
);

if (campaigns.length === 0) {
return res.status(404).json({ message: "Pending campaign not found" });
}

await db.query(
"UPDATE campaigns SET status = ?, admin_notes = ?, reviewed_by = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?",
[status, admin_notes || null, req.user.id, campaignId]
);

res.status(200).json({ message: "Campaign " + status + " successfully" });

} catch (error) {
console.log(error);
res.status(500).json({ message: "Campaign review failed" });
}
};


const getApprovedCampaigns = async (req, res) => {
try {
const { search, category_id } = req.query;

let query = `
SELECT campaigns.id, users.username AS patient_name, categories.name AS category,
campaigns.hospital_name, campaigns.goal_amount, campaigns.story,
campaigns.created_at, COALESCE(SUM(donations.amount), 0) AS raised_amount
FROM campaigns
JOIN users ON campaigns.patient_id = users.id
JOIN categories ON campaigns.category_id = categories.id
LEFT JOIN donations ON campaigns.id = donations.campaign_id
WHERE campaigns.status = 'approved'
`;

const values = [];
if (search) {
query += `
AND (users.username LIKE ? OR campaigns.hospital_name LIKE ?
OR campaigns.story LIKE ?)
`;
values.push(`%${search}%`, `%${search}%`, `%${search}%`);
}
if (category_id) {
query += " AND campaigns.category_id = ?";
values.push(category_id);
}
query += `
GROUP BY campaigns.id, users.username, categories.name, campaigns.hospital_name,
campaigns.goal_amount, campaigns.story, campaigns.created_at
ORDER BY campaigns.created_at DESC
`;
const [campaigns] = await db.query(query, values);
res.status(200).json(campaigns);
} catch (error) {
console.log(error);
res.status(500).json({ message: "Failed to get approved campaigns" });
}
};


const getPatientCampaigns = async (req, res) => {
try {
const [campaigns] = await db.query(
`SELECT campaigns.id, categories.name AS category,
campaigns.hospital_name, campaigns.goal_amount, campaigns.story,
campaigns.status, campaigns.admin_notes, campaigns.created_at,
COALESCE(SUM(donations.amount), 0) AS raised_amount
FROM campaigns
JOIN categories ON campaigns.category_id = categories.id
LEFT JOIN donations ON campaigns.id = donations.campaign_id
WHERE campaigns.patient_id = ?
GROUP BY campaigns.id, categories.name, campaigns.hospital_name,
campaigns.goal_amount, campaigns.story, campaigns.status,
campaigns.admin_notes, campaigns.created_at
ORDER BY campaigns.created_at DESC`,
[req.user.id]
);
res.status(200).json(campaigns);
} catch (error) {
console.log(error);
res.status(500).json({ message: "Failed to get your campaigns" });
}
};



module.exports = { submitCampaign, getPendingCampaigns, reviewCampaign, getApprovedCampaigns, getPatientCampaigns };