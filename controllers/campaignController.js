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

module.exports = { submitCampaign };