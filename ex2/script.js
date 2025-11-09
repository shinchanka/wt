// Experiment 2 - To-Do List with DOM Manipulation

// Get references to HTML elements
const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

// Function to add a new task
function addTask() {
  const taskText = taskInput.value.trim();

  // Validate input
  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  // Create <li> element
  const li = document.createElement("li");

  // Create text node
  const taskSpan = document.createElement("span");
  taskSpan.textContent = taskText;

  // Create delete button
  const delBtn = document.createElement("button");
  delBtn.textContent = "Delete";
  delBtn.classList.add("delete-btn");

  // Append text + delete button to li
  li.appendChild(taskSpan);
  li.appendChild(delBtn);

  // Add li to list
  taskList.appendChild(li);

  // Clear input field
  taskInput.value = "";

  // Add event listeners
  taskSpan.addEventListener("click", () => {
    li.classList.toggle("completed"); // toggle done/undone
  });

  delBtn.addEventListener("click", () => {
    li.remove(); // remove the task
  });
}

// Event listener for Add button
addBtn.addEventListener("click", addTask);

// Add "Enter" key support
taskInput.addEventListener("keypress", function (event) {
  if (event.key === "Enter") addTask();
});
