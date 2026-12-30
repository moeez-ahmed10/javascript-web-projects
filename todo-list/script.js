// Selecting elements
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Add Task Event Listener
addBtn.addEventListener("click", function () {

  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please enter a task");
    return;
  }

  // Create li
  const li = document.createElement("li");

  // Create span for task text
  const span = document.createElement("span");
  span.innerText = taskText;

  // Edit Button
  const editBtn = document.createElement("button");
  editBtn.innerText = "Edit";

  editBtn.addEventListener("click", function () {
    const newTask = prompt("Edit task:", span.innerText);
    if (newTask !== null && newTask.trim() !== "") {
      span.innerText = newTask;
    }
  });

  // Delete Button
  const deleteBtn = document.createElement("button");
  deleteBtn.innerText = "Delete";

  deleteBtn.addEventListener("click", function () {
    taskList.removeChild(li);
  });

  // Append elements
  li.appendChild(span);
  li.appendChild(editBtn);
  li.appendChild(deleteBtn);

  taskList.appendChild(li);

  // Clear input
  taskInput.value = "";
});
