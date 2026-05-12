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

cancelbtn.addEventListener("click", cancelPopup);
overlay.addEventListener("click", cancelPopup);

// input to add the task
const input = document.querySelector(".task-input");
const addBtn = document.querySelector(".add-btn");
let taskArea = document.querySelector(".task-area");
const errMsg = document.querySelector(".popup p");

function addTask() {
  const taskText = input.value.trim();
  if (taskText.length < 5 || taskText.length >= 25) {
    errMsg.style.display = "block";
    return;
  }

  errMsg.style.display = "none";
  tasks.push({ text: taskText, isCompleted: false, date: Date.now() });

  let div = document.createElement("div");
  let span = document.createElement("span");
  let btn = document.createElement("button");

  div.classList.add("task");
  btn.classList.add("check-btn");

  span.textContent = tasks[tasks.length - 1].text;

  div.append(span, btn);
  taskArea.prepend(div);

  // renderTask(tasks);

  localStorage.setItem("task", JSON.stringify(tasks));

  cancelPopup();

  input.value = "";
}

addBtn.addEventListener("click", addTask);
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    addTask();
  }
});

taskArea.addEventListener("click", (e) => {
  if (e.target.classList.contains("check-btn")) {
    const task = e.target.previousElementSibling;
    task.classList.toggle("complete");
    e.target.classList.toggle("checked");
    console.log(e);
  }
});

function renderTask(task) {
  taskArea.innerHTML = "";
  taskNumber.textContent = ` 2 of ${task.length} habits completed`;
  task.forEach((element) => {
    taskArea.innerHTML += `
  <div class="task">
  <span>${element.text}</span>
  <button class="check-btn"></button>
  </div>
  `;
  });
}

renderTask(tasks);
