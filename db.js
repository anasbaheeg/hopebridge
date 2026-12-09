
const mysql = require("mysql2/promise");

const dotenv = require("dotenv");

dotenv.config();

const db = mysql.createPool({
host: process.env.DB_HOST,
port: process.env.DB_PORT || 3306,
user: process.env.DB_USER,
password: process.env.DB_PASSWORD,
database: process.env.DB_NAME
});



const createUserTable = `CREATE TABLE IF NOT EXISTS users (
id INT AUTO_INCREMENT PRIMARY KEY,
username VARCHAR(255) NOT NULL,
email VARCHAR(255) UNIQUE NOT NULL,
password VARCHAR(255) NOT NULL,
role ENUM('admin', 'donor', 'patient') NOT NULL DEFAULT 'donor',
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)`;



const createCategoryTable = `CREATE TABLE IF NOT EXISTS categories (
id INT AUTO_INCREMENT PRIMARY KEY,
name VARCHAR(150) UNIQUE NOT NULL
)`;


const createCampaignTable = `CREATE TABLE IF NOT EXISTS campaigns (
id INT AUTO_INCREMENT PRIMARY KEY,
patient_id INT NOT NULL,
category_id INT NOT NULL,
hospital_name VARCHAR(255) NOT NULL,
goal_amount DECIMAL(10,2) NOT NULL,
story TEXT NOT NULL,
status ENUM('pending', 'approved', 'rejected') NOT NULL DEFAULT 'pending',
admin_notes TEXT,
reviewed_by INT,
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
FOREIGN KEY (patient_id) REFERENCES users(id),
FOREIGN KEY (category_id) REFERENCES categories(id),
FOREIGN KEY (reviewed_by) REFERENCES users(id)
)`;



const createDonationTable = `CREATE TABLE IF NOT EXISTS donations (
id INT AUTO_INCREMENT PRIMARY KEY,
donor_id INT NOT NULL,
campaign_id INT NOT NULL,
amount DECIMAL(10,2) NOT NULL,
message TEXT,
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
FOREIGN KEY (donor_id) REFERENCES users(id),
FOREIGN KEY (campaign_id) REFERENCES campaigns(id)
)`;

module.exports = {
db,
createUserTable,
createCategoryTable,
createCampaignTable,
createDonationTable
};
