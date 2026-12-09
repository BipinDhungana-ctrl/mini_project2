
const studentForm = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");
const searchInput = document.getElementById("search");

let students = [];

studentForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const student = {
    id: Date.now(),
    name: document.getElementById("name").value.trim(),
    email: document.getElementById("email").value.trim(),
    course: document.getElementById("course").value.trim()
  };

  students.push(student);
  studentForm.reset();
  displayStudents();
});

function displayStudents() {
  const search = searchInput.value.toLowerCase();

  studentList.innerHTML = "";

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(search) ||
    student.course.toLowerCase().includes(search)
  );

  if (filteredStudents.length === 0) {
    studentList.textContent = "No students found.";
    return;
  }

  filteredStudents.forEach(student => {
    const li = document.createElement("li");
    li.className = "student";

    const details = document.createElement("span");
    details.textContent =
      `${student.name} | ${student.email} | ${student.course}`;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete";

    deleteButton.addEventListener("click", () => {
      students = students.filter(item => item.id !== student.id);
      displayStudents();
    });

    li.append(details, deleteButton);
    studentList.appendChild(li);
  });
}

searchInput.addEventListener("input", displayStudents);
