
const pendingList = document.getElementById("pending-list");

async function loadPendingCampaigns() {
try {
const response = await fetch("https://localhost:3000/api/campaigns/pending", {
credentials: "include"
});

const campaigns = await response.json();

if (!response.ok) {
alert(campaigns.message);
return;
}

pendingList.innerHTML = "";

if (campaigns.length === 0) {
pendingList.innerHTML = "<p>No pending applications</p>";
return;
}

campaigns.forEach(function(campaign) {
const card = document.createElement("div");
card.className = "campaign-card";
card.innerHTML = `
<h3>${campaign.hospital_name}</h3>
<p>Patient: ${campaign.patient_name}</p>
<p>Category: ${campaign.category}</p>
<p>Funding Goal: ${campaign.goal_amount}</p>
<p>Medical Story: ${campaign.story}</p>
<button onclick="reviewCampaign(${campaign.id}, 'approved')">Approve</button>
<button onclick="reviewCampaign(${campaign.id}, 'rejected')">Reject</button>
`;
pendingList.appendChild(card);
});

} catch (error) {
pendingList.innerHTML = "<p>Could not load applications.</p>";
}
}
loadPendingCampaigns();
async function reviewCampaign(id, status) {
const admin_notes = prompt("Enter review notes (optional):");

try {
const response = await fetch("https://localhost:3000/api/campaigns/" + id + "/review", {
method: "PATCH",
headers: {
"Content-Type": "application/json"
},
credentials: "include",
body: JSON.stringify({
status: status,
admin_notes: admin_notes
})
});

const data = await response.json();

if (response.ok) {
alert(data.message);
loadPendingCampaigns();
} else {
alert(data.message);
}

} catch (error) {
alert("Could not connect to the server.");
}
}
