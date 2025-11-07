// Generate timetable rows (hours from 8am to 6pm)
const timetableBody = document.getElementById("timetableBody");
for (let hour = 8; hour <= 18; hour++) {
  const row = document.createElement("tr");
  const timeCell = document.createElement("td");
  timeCell.textContent = `${hour}:00`;
  row.appendChild(timeCell);

  // Empty cells for each weekday
  ["Monday","Tuesday","Wednesday","Thursday","Friday"].forEach(day => {
    const cell = document.createElement("td");
    cell.setAttribute("data-day", day);
    cell.setAttribute("data-hour", hour);
    row.appendChild(cell);
  });

  timetableBody.appendChild(row);
}

// Handle Class Timetable
const classForm = document.getElementById("classForm");
let classes = JSON.parse(localStorage.getItem("classes")) || [];
renderClasses();

classForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const course = document.getElementById("course").value;
  const day = document.getElementById("day").value;
  const time = document.getElementById("time").value;
  const hour = parseInt(time.split(":")[0]);

  const newClass = { course, day, hour };
  classes.push(newClass);
  localStorage.setItem("classes", JSON.stringify(classes));

  renderClasses();
  classForm.reset();
});

function renderClasses() {
  // Clear timetable cells
  document.querySelectorAll("#timetableBody td[data-day]").forEach(cell => {
    cell.textContent = "";
  });

  classes.forEach(c => {
    const cell = document.querySelector(
      `td[data-day='${c.day}'][data-hour='${c.hour}']`
    );
    if (cell) cell.textContent = c.course;
  });
}

// Handle Exam Countdown
const examForm = document.getElementById("examForm");
const examList = document.getElementById("examList");
let exams = JSON.parse(localStorage.getItem("exams")) || [];
renderExams();

examForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const exam = document.getElementById("exam").value;
  const examDate = new Date(document.getElementById("examDate").value);

  const newExam = { exam, examDate };
  exams.push(newExam);
  localStorage.setItem("exams", JSON.stringify(exams));

  renderExams();
  examForm.reset();
});

function renderExams() {
  examList.innerHTML = "";
  exams.forEach((ex, index) => {
    const li = document.createElement("li");
    updateCountdown(li, ex.exam, new Date(ex.examDate));

    examList.appendChild(li);
    setInterval(() => updateCountdown(li, ex.exam, new Date(ex.examDate)), 1000);
  });
}

function updateCountdown(li, exam, examDate) {
  const now = new Date();
  const diff = examDate - now;
  if (diff <= 0) {
    li.textContent = `${exam} - Exam Day! 🎉`;
  } else {
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    li.textContent = `${exam} - ${days}d ${hours}h ${minutes}m ${seconds}s left`;
  }
}
