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
function storage(tasks) {
  localStorage.setItem("task", JSON.stringify(tasks));
}

cancelbtn.addEventListener("click", cancelPopup);
overlay.addEventListener("click", cancelPopup);

// input to add the task
const input = document.querySelector(".task-input");
const addBtn = document.querySelector(".add-btn");
let taskArea = document.querySelector(".task-area");
const errMsg = document.querySelector(".popup p");

function createTaskElement() {
  let div = document.createElement("div");
  let span = document.createElement("span");
  let btn = document.createElement("button");

  div.classList.add("task");
  btn.classList.add("check-btn");

  span.textContent = tasks[tasks.length - 1].text;

  div.append(span, btn);
  taskArea.prepend(div);
}

function addTasks() {
  const taskText = input.value.trim();
  if (taskText.length < 5 || taskText.length >= 25) {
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
  renderTask(tasks);
  // createTaskElement();

  storage(tasks);
  // updateProgress(tasks);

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

  tasks.map((task) => {
    if (task.id === id) {
      console.log((task.isCompleted = !task.isCompleted));
    }
    // task.id === id ? { task, isCompleted: !task.isCompleted } : task;
  });

  storage(tasks);

  console.log(taskElement);
});

// function updateProgress(task) {
//   taskNumber.textContent = ` 2 of ${task.length} habits completed`;
// }

function renderTask(task) {
  // updateProgress(task);
  taskArea.innerHTML = "";
  task.forEach((element) => {
    taskArea.innerHTML += `
  <div class="task" id=${element.id}>
  <span id=${element.id}>${element.text}</span>
  <button class="check-btn"></button>
  </div>
  `;
  });
}

renderTask(tasks);
