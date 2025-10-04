let students = JSON.parse(localStorage.getItem("students")) || [];
const form = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");
const searchInput = document.getElementById("search");
const messageBox = document.getElementById("message");


// Render student cards
function renderStudents(list = students) {
studentList.innerHTML = "";
list.forEach((student, index) => {
const card = document.createElement("div");
card.className = "student-card";
card.innerHTML = `
<h3>${student.name}</h3>
<p><strong>Age:</strong> ${student.age}</p>
<p><strong>Course:</strong> ${student.course}</p>
<p><strong>Email:</strong> ${student.email}</p>
<button class="delete-btn" onclick="deleteStudent(${index})">Delete</button>
`;
studentList.appendChild(card);
});
localStorage.setItem("students", JSON.stringify(students));
}


// Add student
form.addEventListener("submit", (e) => {
e.preventDefault();


const name = document.getElementById("name").value.trim();
const age = document.getElementById("age").value.trim();
const course = document.getElementById("course").value.trim();
const email = document.getElementById("email").value.trim();


if (!name || !course || !email || isNaN(age) || age <= 0 || !email.includes("@")) {
showMessage("Please fill all fields correctly", true);
return;
}


students.push({ name, age, course, email });
renderStudents();
form.reset();
showMessage("Student Added Successfully!");
});

// Delete student
function deleteStudent(index) {
students.splice(index, 1);
renderStudents();
showMessage("Student Deleted Successfully!");
}

// Search
searchInput.addEventListener("keyup", () => {
const filtered = students.filter((s) =>
s.name.toLowerCase().includes(searchInput.value.toLowerCase())
);
renderStudents(filtered);
});

// Sort
const sortNameBtn = document.getElementById("sortName");
const sortAgeBtn = document.getElementById("sortAge");


sortNameBtn.addEventListener("click", () => {
students.sort((a, b) => a.name.localeCompare(b.name));
renderStudents();
});


sortAgeBtn.addEventListener("click", () => {
students.sort((a, b) => a.age - b.age);
renderStudents();
});

// Fetch random students
const fetchBtn = document.getElementById("fetchData");
fetchBtn.addEventListener("click", async () => {
try {
const res = await fetch("https://jsonplaceholder.typicode.com/users");
const data = await res.json();
data.slice(0, 5).forEach((user) => {
students.push({
name: user.name,
age: Math.floor(Math.random() * 10) + 18,
course: "CS",
email: user.email,
});
});
renderStudents();
showMessage("Fetched Random Students!");
} catch (error) {
showMessage("Error fetching data", true);
}
});


// Show temporary message
function showMessage(msg, isError = false) {
messageBox.style.color = isError ? "red" : "green";
messageBox.textContent = msg;
setTimeout(() => (messageBox.textContent = ""), 2000);
}


// Initial render
renderStudents();




