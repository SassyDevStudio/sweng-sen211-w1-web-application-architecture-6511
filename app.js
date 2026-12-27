const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const filter = document.getElementById("filter");
const error = document.getElementById("error");

let tasks = [];

function renderTasks() {
  taskList.innerHTML = "";

  const selectedFilter = filter.value;

  const filteredTasks = tasks.filter(task => {
    if (selectedFilter === "pending") return !task.completed;
    if (selectedFilter === "completed") return task.completed;
    return true;
  });

  filteredTasks.forEach(task => {
    const li = document.createElement("li");

    if (task.completed) li.classList.add("completed");

    const title = document.createElement("span");
    title.textContent = task.title;

    const toggleButton = document.createElement("button");
    toggleButton.textContent = task.completed ? "Undo" : "Complete";
    toggleButton.addEventListener("click", () => {
      task.completed = !task.completed;
      renderTasks();
    });

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", () => {
      tasks = tasks.filter(item => item.id !== task.id);
      renderTasks();
    });

    li.append(title, toggleButton, deleteButton);
    taskList.appendChild(li);
  });
}

taskForm.addEventListener("submit", event => {
  event.preventDefault();

  const title = taskInput.value.trim();

  if (!title) {
    error.textContent = "Please enter a task.";
    return;
  }

  error.textContent = "";

  tasks.push({
    id: Date.now(),
    title: title,
    completed: false
  });

  taskInput.value = "";
  renderTasks();
});

filter.addEventListener("change", renderTasks);
