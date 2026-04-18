const form = document.getElementById("todo-form");
const taskList = document.getElementById("task-list");
const emptyState = document.getElementById("empty-state");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(form);
  const title = String(formData.get("taskName") || "").trim();
  const date = String(formData.get("taskDate") || "").trim();
  const priority = String(formData.get("taskPriority") || "").trim();

  if (!title) {
    document.getElementById("task-name").focus();
    return;
  }

  const item = document.createElement("li");
  item.className = "task-item";

  const heading = document.createElement("p");
  heading.className = "task-title";
  heading.textContent = title;

  const meta = document.createElement("p");
  meta.className = "task-meta";
  meta.textContent = [date ? formatDate(date) : "No date selected", priority]
    .filter(Boolean)
    .join(" - ");

  item.append(heading, meta);
  taskList.prepend(item);

  form.reset();
  toggleEmptyState();
});

function toggleEmptyState() {
  emptyState.hidden = taskList.children.length > 0;
}

function formatDate(value) {
  const date = new Date(`${value}T00:00:00`);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return date.toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}

toggleEmptyState();
