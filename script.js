/*
Sources:
localStorage: https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage
createElement: https://developer.mozilla.org/en-US/docs/Web/API/Document/createElement
*/

const taskForm = document.getElementById("task-form");
const taskList = document.getElementById("task-list");
const emptyMessage = document.getElementById("empty-message");

const classFilter = document.getElementById("class-filter");
const prioritySort = document.getElementById("priority-sort");
const filterButtons = document.querySelectorAll(".filter-btn");

const totalCount = document.getElementById("total-count");
const completedCount = document.getElementById("completed-count");
const activeCount = document.getElementById("active-count");
const statusMessage = document.getElementById("status-message");

let tasks = JSON.parse(localStorage.getItem("gradtrackTasks")) || [];
let currentFilter = "all";
let currentClass = "all";

function saveTasks() {
  localStorage.setItem("gradtrackTasks", JSON.stringify(tasks));
}

function updateCounts() {
  totalCount.textContent = tasks.length;
  completedCount.textContent = tasks.filter(task => task.completed === true).length;
  activeCount.textContent = tasks.filter(task => task.completed === false).length;
}

function getPriorityNumber(priority) {
  if (priority === "High") return 3;
  if (priority === "Medium") return 2;
  return 1;
}

function toggleTask(taskId) {
  tasks = tasks.map(task => {
    if (task.id === taskId) {
      return {
        ...task,
        completed: !task.completed
      };
    }

    return task;
  });

  saveTasks();
  renderTasks();
}

function deleteTask(taskId) {
  tasks = tasks.filter(task => task.id !== taskId);
  saveTasks();
  renderTasks();
}

function renderTasks() {
  taskList.innerHTML = "";

  let filteredTasks = tasks.filter(task => {
    if (currentFilter === "active") {
      return task.completed === false;
    }

    if (currentFilter === "completed") {
      return task.completed === true;
    }

    return true;
  });

  if (currentClass !== "all") {
    filteredTasks = filteredTasks.filter(task => task.className === currentClass);
  }

  if (prioritySort.value === "high") {
    filteredTasks.sort((a, b) => getPriorityNumber(b.priority) - getPriorityNumber(a.priority));
  }

  if (prioritySort.value === "low") {
    filteredTasks.sort((a, b) => getPriorityNumber(a.priority) - getPriorityNumber(b.priority));
  }

  emptyMessage.style.display = filteredTasks.length === 0 ? "block" : "none";

  filteredTasks.forEach(task => {
    const li = document.createElement("li");
    li.classList.add("task-item", `priority-${task.priority.toLowerCase()}`);

    if (task.completed === true) {
      li.classList.add("completed");
    }

    const topRow = document.createElement("div");
    topRow.classList.add("task-top");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", `Mark ${task.text} as completed`);

    checkbox.addEventListener("change", () => {
      toggleTask(task.id);
    });

    const title = document.createElement("span");
    title.classList.add("task-title");
    title.textContent = task.text;

    topRow.appendChild(checkbox);
    topRow.appendChild(title);

    const meta = document.createElement("p");
    meta.classList.add("task-meta");
    meta.textContent = `${task.className} | Due: ${task.dueDate}`;

    const priorityBadge = document.createElement("span");
    priorityBadge.classList.add("priority-badge", `badge-${task.priority.toLowerCase()}`);
    priorityBadge.textContent = `${task.priority} priority`;

    const deleteButton = document.createElement("button");
    deleteButton.classList.add("delete-btn");
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", () => {
      deleteTask(task.id);
    });

    li.appendChild(topRow);
    li.appendChild(meta);
    li.appendChild(priorityBadge);
    li.appendChild(deleteButton);

    taskList.appendChild(li);
  });

  updateCounts();
}

taskForm.addEventListener("submit", event => {
  event.preventDefault();

  const taskInput = document.getElementById("task-input");
  const classInput = document.getElementById("class-input");
  const dueDateInput = document.getElementById("due-date-input");
  const priorityInput = document.getElementById("priority-input");

  const newTask = {
    id: Date.now(),
    text: taskInput.value.trim(),
    className: classInput.value,
    dueDate: dueDateInput.value,
    priority: priorityInput.value,
    completed: false
  };

  tasks.push(newTask);
  saveTasks();
  renderTasks();

  statusMessage.textContent = "Task added.";
  taskForm.reset();
  taskInput.focus();
});

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;

    filterButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    renderTasks();
  });
});

classFilter.addEventListener("change", () => {
  currentClass = classFilter.value;
  renderTasks();
});

prioritySort.addEventListener("change", () => {
  renderTasks();
});

renderTasks();