// Experiment 6 - AJAX / JSON Data Fetch using Fetch API

document.getElementById("loadBtn").addEventListener("click", loadStudents);

function loadStudents() {
  fetch("students.json")
    .then(response => {
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      return response.json();
    })
    .then(data => {
      displayData(data);
    })
    .catch(error => {
      document.getElementById("output").innerHTML = `<p style='color:red;'>Error: ${error.message}</p>`;
    });
}

// Function to display JSON data as a table
function displayData(students) {
  let html = `
    <table>
      <tr>
        <th>Roll No</th>
        <th>Name</th>
        <th>Branch</th>
      </tr>
  `;

  students.forEach(student => {
    html += `
      <tr>
        <td>${student.roll}</td>
        <td>${student.name}</td>
        <td>${student.branch}</td>
      </tr>
    `;
  });

  html += `</table>`;
  document.getElementById("output").innerHTML = html;
}
