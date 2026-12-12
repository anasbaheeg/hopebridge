const form = document.querySelector("form");

form.addEventListener("submit", async function(event) {
event.preventDefault();

const username = form.username.value;
const email = form.email.value;

try {
const response = await fetch("https://localhost:3000/api/auth/account", {
method: "PUT",
headers: {
"Content-Type": "application/json"
},
credentials: "include",
body: JSON.stringify({
username: username,
email: email
})
});

const data = await response.json();

if (response.ok) {
alert("Account updated successfully!");
} else {
alert(data.message);
}

} catch (error) {
alert("Could not connect to the server.");
}
});
