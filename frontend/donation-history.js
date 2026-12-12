const donationTable = document.getElementById("donation-table");
async function loadDonations() {
try {
const response = await fetch("https://localhost:3000/api/donations/history", {
credentials: "include"
});
const donations = await response.json();
if (!response.ok) {
alert(donations.message);
return;
}
if (donations.length === 0) {
donationTable.innerHTML += "<tr><td colspan='4'>No donations found.</td></tr>";
return;
}
donations.forEach(function(donation) {
const row = document.createElement("tr");
row.innerHTML = `
<td>${donation.hospital_name} - ${donation.category}</td>
<td>${donation.amount}</td>
<td>${new Date(donation.created_at).toLocaleDateString()}</td>
<td>${donation.message || ""}</td>
`;
donationTable.appendChild(row);
});
} catch (error) {
console.log("Could not load donation history.");
}
}
loadDonations();