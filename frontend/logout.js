async function logout() {
try {
const response = await fetch("https://localhost:3000/api/auth/logout", {
method: "POST",
credentials: "include"
});

if (response.ok) {
window.location.href = "login.html";
} else {
alert("Logout failed.");
}

} catch (error) {
alert("Could not connect to the server.");
}
}