const campaignList = document.getElementById("campaign-list");
async function loadCampaigns() {
try {
const response = await fetch("https://localhost:3000/api/campaigns/my-campaigns", {
credentials: "include"
});
const campaigns = await response.json();
if (!response.ok) {
alert(campaigns.message);
return;
}
campaignList.innerHTML = "";

if (campaigns.length === 0) {
campaignList.innerHTML = "<p>You have no submitted any campaigns.</p>";
return;
}
campaigns.forEach(function(campaign) {
const card = document.createElement("div");
card.className = "campaign-card";
card.innerHTML = `
<h3>${campaign.hospital_name}</h3>
<p>Category: ${campaign.category}</p>
<p>Funding Goal: ${campaign.goal_amount}</p>
<p>Raised: ${campaign.raised_amount}</p>
<p>Status: ${campaign.status}</p>
`;
campaignList.appendChild(card);
});
} catch (error) {
campaignList.innerHTML = "<p>Could not load your campaigns.</p>";
}
}
loadCampaigns();
