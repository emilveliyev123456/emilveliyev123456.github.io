const form = document.querySelector("#todo-form");
const taskInput = document.querySelector("#todo-input");
const taskList = document.querySelector("#todo-list");
const emptyMessage = document.querySelector("#todo-empty");
const status = document.querySelector("#todo-status");
const summary = document.querySelector("#todo-summary");
let nextTaskId = 0;

function updateSummary() {
  const rows = [...taskList.children];
  const completedCount = rows.filter(row => row.classList.contains("is-complete")).length;
  const openCount = rows.length - completedCount;
  summary.textContent = `${openCount} open, ${completedCount} completed, ${rows.length} total.`;
  emptyMessage.hidden = rows.length > 0;
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const taskName = taskInput.value.trim();
  if (!taskName) {
    status.textContent = "Enter a task before adding it.";
    taskInput.focus();
    return;
  }

  const row = document.createElement("li");
  row.className = "task-row";
  row.dataset.taskId = String(nextTaskId);
  nextTaskId += 1;

  const label = document.createElement("label");
  label.className = "task-label";
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  const text = document.createElement("span");
  text.className = "task-text";
  text.textContent = taskName;
  label.append(checkbox, text);

  checkbox.addEventListener("change", () => {
    row.classList.toggle("is-complete", checkbox.checked);
    status.textContent = checkbox.checked
      ? `Marked "${taskName}" complete.`
      : `Reopened "${taskName}".`;
    updateSummary();
  });

  const removeButton = document.createElement("button");
  removeButton.className = "task-remove";
  removeButton.type = "button";
  removeButton.textContent = "Remove";
  removeButton.setAttribute("aria-label", `Remove task: ${taskName}`);
  removeButton.addEventListener("click", () => {
    row.remove();
    status.textContent = `Removed "${taskName}".`;
    updateSummary();
  });

  row.append(label, removeButton);
  taskList.append(row);
  taskInput.value = "";
  status.textContent = `Added "${taskName}".`;
  updateSummary();
  taskInput.focus();
});
