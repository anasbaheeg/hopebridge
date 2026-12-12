const form = document.querySelector("form");
const parameters = new URLSearchParams(window.location.search);
const campaignId = parameters.get("id");
form.addEventListener("submit", async function(event) {
event.preventDefault();
if (!campaignId) {
alert("Campaign ID is missing.");
return;
}
const amount = form.amount.value;
const message = form.message.value;
try {
const response = await fetch("https://localhost:3000/api/donations", {
method: "POST",
headers: {
"Content-Type": "application/json"
},
credentials: "include",
body: JSON.stringify({
campaign_id: campaignId,
amount: amount,
message: message
})
});
const data = await response.json();
if (response.ok) {
alert("Donation submitted successfully!");
window.location.href = "donation-history.html";
} else {
alert(data.message);
}

} catch (error) {
alert("Could not connect to the server.");
}
});