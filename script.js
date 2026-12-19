let courses = [];
let grades = [];
let credits = [];

function addCourse() {
  let courseName = document.getElementById("courseInput").value;
  let grade = Number(document.getElementById("gradeInput").value);
  let credit = Number(document.getElementById("creditInput").value);

  if (courseName === "" || credit <= 0 || grade < 0 || grade > 4) {
    alert("Please enter a valid course name, grade (0 - 4), and credit hours!");
    return;
  }

  courses.push(courseName);
  grades.push(grade);
  credits.push(credit);

  let list = document.getElementById("courseList");
  list.innerHTML = list.innerHTML + "<li>" + courseName + " - Grade: " + grade + " (" + credit + " cr)</li>";

  document.getElementById("courseInput").value = "";
  document.getElementById("gradeInput").value = "";
  document.getElementById("creditInput").value = "";
}

function calculateFinalCGPA() {
  if (courses.length === 0) {
    alert("Please add at least one course first!");
    return;
  }

  let totalPoints = 0;
  let totalCredits = 0;

  for (let i = 0; i < courses.length; i++) {
    totalPoints = totalPoints + (grades[i] * credits[i]);
    totalCredits = totalCredits + credits[i];
  }

  let cgpa = totalPoints / totalCredits;

  document.getElementById("result").innerText = "Final CGPA: " + cgpa.toFixed(2);

  let messageBox = document.getElementById("message");

  if (cgpa >= 2.0) {
    messageBox.innerText = "Congratulations! You Passed!";
    messageBox.style.color = "green";
  } else {
    messageBox.innerText = "Sorry, you failed. Keep working hard!";
    messageBox.style.color = "red";
  }
}
