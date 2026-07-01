const fab = document.querySelector(".fab");
const popup = document.querySelector(".popup");
const overlay = document.querySelector(".overlay");
const cancelbtn = document.querySelector(".cancel-btn");
let taskNumber = document.querySelector(".progress-card p");

let tasks = JSON.parse(localStorage.getItem("task")) || [];

// show the popup for the input
fab.addEventListener("click", (e) => {
  popup.classList.remove("hidden");
  overlay.classList.remove("hidden");
  document.querySelector(".task-input").focus();

  setTimeout(() => {
    popup.classList.add("active");
  }, 10);
});

function cancelPopup() {
  popup.classList.remove("active");
  setTimeout(() => {
    popup.classList.add("hidden");
    overlay.classList.add("hidden");
  }, 300);
}
// store the tasks in local storage
function saveTasks() {
  localStorage.setItem("task", JSON.stringify(tasks));
}

cancelbtn.addEventListener("click", cancelPopup);
overlay.addEventListener("click", cancelPopup);

// input to add the task
const input = document.querySelector(".task-input");
const addBtn = document.querySelector(".add-btn");
let taskArea = document.querySelector(".task-area");
const errMsg = document.querySelector(".popup p");

function createTaskElement(task) {
  let div = document.createElement("div");
  let span = document.createElement("span");
  let btn = document.createElement("button");

  div.classList.add("task");
  btn.classList.add("check-btn");

  if (task.isCompleted) {
    btn.classList.add("completed");
  }

  span.textContent = task.text;
  div.setAttribute("id", task.id);
  // span.setAttribute("id", task.id);

  div.append(span, btn);
  taskArea.append(div);
}

function addTasks() {
  const taskText = input.value.trim();
  if (taskText.length < 2 || taskText.length >= 25) {
    errMsg.style.display = "block";
    return;
  }

  errMsg.style.display = "none";
  tasks.push({
    id: crypto.randomUUID(),
    text: taskText,
    isCompleted: false,
    date: Date.now(),
  });
  saveTasks();

  renderTask(tasks);

  cancelPopup();

  input.value = "";
}

addBtn.addEventListener("click", addTasks);
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    addTasks();
  }
});

taskArea.addEventListener("click", (e) => {
  if (!e.target.classList.contains("check-btn")) return;
  const taskElement = e.target.closest(".task");
  const id = taskElement.id;

  tasks = tasks.map((task) => {
    return task.id === id ? { ...task, isCompleted: !task.isCompleted } : task;
  });
  saveTasks();
  renderTask(tasks);
});

// find the percentage of the completed tasks
function percentage(completedCount, totalTask) {
  if (totalTask === 0) {
    return `0%`;
  }
  return `${Math.round((completedCount / totalTask) * 100)}%`;
}

function updateProgress(tasks) {
  const count = tasks.filter((task) => task.isCompleted).length;

  taskNumber.textContent = `${count} of ${tasks.length} habits completed (${percentage(count, tasks.length)})`;
}

function sortTasks(task) {
  const newTask = [...task].sort((a, b) => {
    return b.date - a.date;
  });
  return newTask;
}

function renderTask() {
  updateProgress(tasks);
  taskArea.innerHTML = "";

  const getSortTask = sortTasks(tasks);

  getSortTask.forEach((task) => {
    createTaskElement(task);
  });
}

renderTask(tasks);
