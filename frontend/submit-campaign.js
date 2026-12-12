const form = document.querySelector("form");
const categorySelect = document.querySelector("select");

async function loadCategories() {
try {
const response = await fetch("https://localhost:3000/api/categories");
const categories = await response.json();

categories.forEach(function(category) {
const option = document.createElement("option");
option.value = category.id;
option.textContent = category.name;
categorySelect.appendChild(option);
});

} catch (error) {
alert("Could not load categories.");
}
}

form.addEventListener("submit", async function(event) {
event.preventDefault();

const category_id = form.category_id.value;
const hospital_name = form.hospital_name.value;
const goal_amount = form.goal_amount.value;
const story = form.story.value;

try {
const response = await fetch("https://localhost:3000/api/campaigns", {
method: "POST",
headers: {
"Content-Type": "application/json"
},
credentials: "include",
body: JSON.stringify({
category_id: category_id,
hospital_name: hospital_name,
goal_amount: goal_amount,
story: story
})
});

const data = await response.json();

if (response.ok) {
alert("Campaign submitted successfully");
window.location.href = "my-campaigns.html";
} else {
alert(data.message);
}

} catch (error) {
alert("Could not connect to the server.");
}
});

loadCategories();
