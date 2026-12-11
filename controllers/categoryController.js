const { db } = require("../db.js");

const createCategory = async (req, res) => {
try {
const { name } = req.body;

if (!name || !name.trim()) {
return res.status(400).json({ message: "Category name is required" });
}

await db.query(
"INSERT INTO categories (name) VALUES (?)",
[name.trim()]
);

res.status(201).json({ message: "Category created successfully" });

} catch (error) {
if (error.code === "ER_DUP_ENTRY") {
return res.status(409).json({ message: "Category already exists" });
}

res.status(500).json({ message: "Failed to create category" });
}
};


const getCategories = async (req, res) => {
try {
const [categories] = await db.query("SELECT * FROM categories");

res.status(200).json(categories);

} catch (error) {
res.status(500).json({ message: "Failed to get categories" });
}
};

module.exports = { createCategory, getCategories };