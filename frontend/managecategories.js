const form = document.querySelector("form");
const categoryList = document.getElementById("category-list");

async function loadCategories() {
try {
const response = await fetch("https://localhost:3000/api/categories");
const categories = await response.json();

categoryList.innerHTML = "";

categories.forEach(function(category) {
const item = document.createElement("p");
item.textContent = category.name;
categoryList.appendChild(item);
});
} catch (error) {
categoryList.innerHTML = "<p>Could not load categories.</p>";
}
}
form.addEventListener("submit", async function(event) {
event.preventDefault();
const category_name = form.category_name.value;
try {
const response = await fetch("https://localhost:3000/api/categories", {
method: "POST",
headers: {
"Content-Type": "application/json"
},
credentials: "include",
body: JSON.stringify({
name: category_name
})
});
const data = await response.json();
if (response.ok) {
alert("Category added successfully");
form.reset();
loadCategories();
} else {
alert(data.message);
}
} catch (error) {
alert("Could not connect to the server.");
}
});
loadCategories();