
const campaignList = document.getElementById("campaign-list");

async function loadCampaigns() {
try {
const response = await fetch("https://localhost:3000/api/campaigns/approved");
const campaigns = await response.json();

if (!response.ok) {
campaignList.textContent = "Could not load campaigns.";
return;
}

campaignList.innerHTML = "";

if (campaigns.length === 0) {
campaignList.textContent = "No approved campaigns available.";
return;
}

campaigns.forEach(function(campaign) {
const card = document.createElement("div");
card.className = "campaign-card";

const title = document.createElement("h3");
title.textContent = campaign.hospital_name;

const patient = document.createElement("p");
patient.textContent = "Patient: " + campaign.patient_name;

const category = document.createElement("p");
category.textContent = "Category: " + campaign.category;

const goal = document.createElement("p");
goal.textContent = "Funding Goal: " + campaign.goal_amount;

const raised = document.createElement("p");
raised.textContent = "Amount Raised: " + campaign.raised_amount;

const story = document.createElement("p");
story.textContent = "Medical Story: " + campaign.story;

card.appendChild(title);
card.appendChild(patient);
card.appendChild(category);
card.appendChild(goal);
card.appendChild(raised);
card.appendChild(story);

campaignList.appendChild(card);
});

} catch (error) {
campaignList.textContent = "Could not connect to the server.";
}
}

loadCampaigns();
