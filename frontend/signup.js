const form = document.querySelector("form");
form.addEventListener("submit", async function(event) {
event.preventDefault();
const username = form.username.value;
const email = form.email.value;
const password = form.password.value;
const role = form.role.value;
try {
const response = await fetch("https://localhost:3000/api/auth/register", {
method: "POST",
headers: {
"Content-Type": "application/json"
},
body: JSON.stringify({
username: username,
email: email,
password: password,
role: role
})
});
const data = await response.json();
if (response.ok) {
alert("Account created successfully!");
window.location.href = "login.html";
} else {
alert(data.message);
}
} catch (error) {
alert("Could not connect.");
}
});