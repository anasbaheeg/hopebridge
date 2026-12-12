const form = document.querySelector("form");
form.addEventListener("submit", async function(event) {
event.preventDefault();
const email = form.email.value;
const password = form.password.value;
try {
const response = await fetch("https://localhost:3000/api/auth/login", {
method: "POST",
headers: {
"Content-Type": "application/json"
},
credentials: "include",
body: JSON.stringify({
email: email,
password: password
})
});
const data = await response.json();
if (response.ok) {
if (data.user.role === "patient") {
window.location.href = "patient-dashboard.html";
} else if (data.user.role === "donor") {
window.location.href = "donor-dashboard.html";
} else if (data.user.role === "admin") {
window.location.href = "Admindashboard.html";
}
} else {
alert(data.message);
}
} catch (error) {
alert("Could not connect to the server.");
}
});