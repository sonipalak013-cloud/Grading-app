const students = [];

document.getElementById('submitBtn').addEventListener('click', function () {
  const name = document.getElementById('name').value.trim();
  const subject = document.getElementById('subject').value.trim();
  const marks = parseInt(document.getElementById('marks').value.trim());

  if (!name || !subject || isNaN(marks)) {
    alert("Please fill in all fields correctly.");
    return;
  }

  let grade = '';
  if (marks >= 90) grade = 'Grade: A';
  else if (marks >= 75) grade = 'Grade: B';
  else if (marks >= 60) grade = 'Grade: C';
  else if (marks >= 40) grade = 'Grade: D';
  else grade = 'Grade: F';

  const resultText = `Result for ${name} in ${subject}: ${grade}`;
  document.getElementById('result').innerText = resultText;

  const studentObj = { name, subject, marks, grade };
  students.push(studentObj);

  document.getElementById('count').innerText = `Total students: ${students.length}`;

  // ✅ Show result in alert
  const alertMessage = `Student added successfully\n\n` +
    `Name: ${name}\n` +
    `Subject: ${subject}\n` +
    `Marks: ${marks}\n` +
    `${grade}`;
  alert(alertMessage);

  // ✅ Console logs
  console.log(resultText);
  console.log(`Total Students: ${students.length}`);
  console.log("Student Names Entered:");
  students.forEach((s, index) => {
    console.log(`${index + 1}. ${s.name}`);
  });

  // Optional: Clear inputs after submission
  document.getElementById('name').value = '';
  document.getElementById('subject').value = '';
  document.getElementById('marks').value = '';
});

document.getElementById('clearBtn').addEventListener('click', function () {
  document.getElementById('name').value = '';
  document.getElementById('subject').value = '';
  document.getElementById('marks').value = '';
  document.getElementById('result').innerText = '';
  document.getElementById('count').innerText = '';
  students.length = 0; // Clear the array
});