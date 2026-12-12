const campaignList = document.getElementById("campaign-list");
const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");
const searchButton = document.querySelector(".filters button");

async function loadCategories() {
try {
const response = await fetch("http://localhost:3000/api/categories");
const categories = await response.json();

categories.forEach(function(category) {
const option = document.createElement("option");
option.value = category.id;
option.textContent = category.name;
categorySelect.appendChild(option);
});

} catch (error) {
console.log("Could not load categories");
}
}

async function loadCampaigns() {
try {
let url = "http://localhost:3000/api/campaigns/approved";

const search = searchInput.value;
const categoryId = categorySelect.value;

const parameters = new URLSearchParams();

if (search) {
parameters.append("search", search);
}

if (categoryId) {
parameters.append("category_id", categoryId);
}

if (parameters.toString()) {
url += "?" + parameters.toString();
}

const response = await fetch(url);
const campaigns = await response.json();

campaignList.innerHTML = "";

if (campaigns.length === 0) {
campaignList.innerHTML = "<p>No campaigns available.</p>";
return;
}

campaigns.forEach(function(campaign) {
const card = document.createElement("div");
card.className = "campaign-card";

card.innerHTML = `
<h3>${campaign.patient_name}</h3>
<p>Category: ${campaign.category}</p>
<p>Hospital: ${campaign.hospital_name}</p>
<p>Goal: ${campaign.goal_amount}</p>
<p>Raised: ${campaign.raised_amount}</p>
<a href="campaign-details.html?id=${campaign.id}" class="button">View Details</a>
`;

campaignList.appendChild(card);
});

} catch (error) {
campaignList.innerHTML = "<p>Could not load campaigns.</p>";
}
}

searchButton.addEventListener("click", loadCampaigns);

loadCategories();
loadCampaigns();