const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

window.onload = loadTasks;

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", e => {
  if (e.key === "Enter") addTask();
});


function addTask() {

  const text = taskInput.value.trim();

  if (text === "") {
    alert("Please enter a task!");
    return;
  }

  const createdAt = new Date().toISOString();

  createTask(text, false, createdAt, null);

  saveTask(text, false, createdAt, null);

  taskInput.value = "";
}


function formatDate(dateStr) {
  return new Date(dateStr).toLocaleString();
}


function getTimeTaken(start, end) {

  const diff = new Date(end) - new Date(start);

  const mins = Math.floor(diff / 60000);
  const secs = Math.floor((diff % 60000) / 1000);

  return `${mins} min ${secs} sec`;
}


function createTask(text, completed, createdAt, completedAt) {

  const li = document.createElement("li");

  if (completed) li.classList.add("completed");

  const span = document.createElement("span");
  span.textContent = text;

  const timeBox = document.createElement("div");
  timeBox.classList.add("time-box");

  const createdLine = document.createElement("small");
  createdLine.textContent =
    `Created at: ${formatDate(createdAt)}`;

  const completedLine = document.createElement("small");

  const takenLine = document.createElement("small");


  if (completed && completedAt) {

    completedLine.textContent =
      `Completed at: ${formatDate(completedAt)}`;

    takenLine.textContent =
      `Time Taken: ${getTimeTaken(createdAt, completedAt)}`;

  }


  timeBox.appendChild(createdLine);
  timeBox.appendChild(completedLine);
  timeBox.appendChild(takenLine);


  const btnGroup = document.createElement("div");
  btnGroup.classList.add("btn-group");


  const doneBtn = document.createElement("button");
  doneBtn.textContent = "✓";
  doneBtn.classList.add("done-btn");

  doneBtn.onclick = () => {

    li.classList.toggle("completed");

    if (li.classList.contains("completed")) {

      const completedTime = new Date().toISOString();

      completedLine.textContent =
        `Completed at: ${formatDate(completedTime)}`;

      takenLine.textContent =
        `Time Taken: ${getTimeTaken(createdAt, completedTime)}`;

    } else {

      completedLine.textContent = "";
      takenLine.textContent = "";

    }

    updateLocalStorage();
  };


  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "✕";
  deleteBtn.classList.add("delete-btn");

  deleteBtn.onclick = () => {
    li.remove();
    updateLocalStorage();
  };


  btnGroup.appendChild(doneBtn);
  btnGroup.appendChild(deleteBtn);

  li.appendChild(span);
  li.appendChild(timeBox);
  li.appendChild(btnGroup);

  taskList.appendChild(li);
}


function saveTask(text, completed, createdAt, completedAt) {

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  tasks.push({
    text,
    completed,
    createdAt,
    completedAt
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
}


function loadTasks() {

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  tasks.forEach(t => {
    createTask(t.text, t.completed, t.createdAt, t.completedAt);
  });
}


function updateLocalStorage() {

  let tasks = [];

  document.querySelectorAll("li").forEach(li => {

    const text = li.querySelector("span").textContent;
    const completed = li.classList.contains("completed");

    const lines = li.querySelectorAll(".time-box small");

    let createdAt = "";
    let completedAt = null;

    if (lines[0]) {
      createdAt = new Date(
        lines[0].textContent.replace("Created at: ", "")
      ).toISOString();
    }

    if (lines[1] && lines[1].textContent !== "") {
      completedAt = new Date(
        lines[1].textContent.replace("Completed at: ", "")
      ).toISOString();
    }

    tasks.push({
      text,
      completed,
      createdAt,
      completedAt
    });

  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
}
