const campaignInfo = document.getElementById("campaign-info");
const parameters = new URLSearchParams(window.location.search);
const campaignId = parameters.get("id");
const donateButton = document.getElementById("donate-button");
donateButton.href = "donate?id=" + campaignId;
console.log("Full page URL:", window.location.href);
console.log("URL search parameters:", window.location.search);
async function loadCampaign() {
try {
const response = await fetch("https://localhost:3000/api/campaigns/approved");
const campaigns = await response.json();
console.log("Campaign ID from URL:", campaignId);
console.log("Campaigns from backend:", campaigns);
const campaign = campaigns.find(function(item) {
return String(item.id) === campaignId;
});
if (!campaign) {
campaignInfo.innerHTML = "<p>Campaign not found.</p>";
return;
}
campaignInfo.innerHTML = `
<h2>${campaign.patient_name}</h2>
<p>Category: ${campaign.category}</p>
<p>Hospital: ${campaign.hospital_name}</p>
<p>Funding Goal: ${campaign.goal_amount}</p>
<p>Raised: ${campaign.raised_amount}</p>
<p>${campaign.story}</p>
`;
} catch (error) {
campaignInfo.innerHTML = "<p>Could not load campaign details.</p>";
}
}
loadCampaign();