const apiBase = "";
const listRoot = document.querySelector("#todo-list");
const emptyNote = document.querySelector("#empty-note");
const filterButtons = document.querySelectorAll("[data-filter]");
const taskForm = document.querySelector("#task-form");
const titleInput = document.querySelector("#task-title");
const dateInput = document.querySelector("#task-date");
const priorityInput = document.querySelector("#task-priority");
const statusBanner = document.querySelector("#status-banner");
const formMessage = document.querySelector("#form-message");
const clearCompletedButton = document.querySelector("#clear-completed");

let todos = [];
let currentFilter = "all";
let editingId = "";

taskForm.addEventListener("submit", handleCreateTodo);
clearCompletedButton.addEventListener("click", clearCompletedTodos);

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;
    render();
  });
});

loadTodos();

async function loadTodos() {
  setStatus("Loading tasks...", "");

  try {
    const response = await fetch(`${apiBase}/api/todos`);
    const payload = await response.json();

    if (!response.ok) {
      throw new Error(payload.error || "Could not load tasks.");
    }

    todos = payload.todos || [];
    setStatus("Board connected to the backend.", "success");
    render();
  } catch (error) {
    setStatus(error.message, "error");
  }
}

async function handleCreateTodo(event) {
  event.preventDefault();

  const title = titleInput.value.trim();

  if (!title) {
    setFormMessage("Task title is required.", "error");
    return;
  }

  setFormMessage("Saving task...", "");

  try {
    const response = await fetch(`${apiBase}/api/todos`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        dueDate: dateInput.value,
        priority: priorityInput.value
      })
    });
    const payload = await response.json();

    if (!response.ok) {
      throw new Error(payload.error || "Could not save the task.");
    }

    todos = payload.todos || [];
    taskForm.reset();
    priorityInput.value = "Medium";
    setFormMessage("Task added.", "success");
    setStatus("Task board updated.", "success");
    render();
  } catch (error) {
    setFormMessage(error.message, "error");
  }
}

async function updateTodo(todoId, updates, successMessage) {
  setStatus("Saving changes...", "");

  try {
    const response = await fetch(`${apiBase}/api/todos/${encodeURIComponent(todoId)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updates)
    });
    const payload = await response.json();

    if (!response.ok) {
      throw new Error(payload.error || "Could not update the task.");
    }

    todos = payload.todos || [];
    setStatus(successMessage, "success");
    render();
  } catch (error) {
    setStatus(error.message, "error");
  }
}

async function deleteTodo(todoId) {
  setStatus("Removing task...", "");

  try {
    const response = await fetch(`${apiBase}/api/todos/${encodeURIComponent(todoId)}`, {
      method: "DELETE"
    });
    const payload = await response.json();

    if (!response.ok) {
      throw new Error(payload.error || "Could not delete the task.");
    }

    todos = payload.todos || [];
    editingId = editingId === todoId ? "" : editingId;
    setStatus("Task deleted.", "success");
    render();
  } catch (error) {
    setStatus(error.message, "error");
  }
}

async function clearCompletedTodos() {
  setStatus("Clearing completed tasks...", "");

  try {
    const response = await fetch(`${apiBase}/api/todos/clear-completed`, {
      method: "POST"
    });
    const payload = await response.json();

    if (!response.ok) {
      throw new Error(payload.error || "Could not clear completed tasks.");
    }

    todos = payload.todos || [];
    setStatus("Completed tasks cleared.", "success");
    render();
  } catch (error) {
    setStatus(error.message, "error");
  }
}

function render() {
  renderFilters();
  renderList();
}

function renderFilters() {
  filterButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.filter === currentFilter);
  });
}

function renderList() {
  const visibleTodos = filterTodos();
  emptyNote.style.display = visibleTodos.length ? "none" : "block";
  listRoot.style.display = visibleTodos.length ? "grid" : "none";

  if (!visibleTodos.length) {
    listRoot.innerHTML = "";
    return;
  }

  listRoot.innerHTML = visibleTodos.map((todo) => renderTodo(todo)).join("");

  listRoot.querySelectorAll("[data-action='toggle']").forEach((input) => {
    input.addEventListener("change", () => {
      updateTodo(input.dataset.id, { completed: input.checked }, "Task updated.");
    });
  });

  listRoot.querySelectorAll("[data-action='delete']").forEach((button) => {
    button.addEventListener("click", () => {
      deleteTodo(button.dataset.id);
    });
  });

  listRoot.querySelectorAll("[data-action='edit']").forEach((button) => {
    button.addEventListener("click", () => {
      editingId = button.dataset.id;
      render();
    });
  });

  listRoot.querySelectorAll("[data-action='cancel-edit']").forEach((button) => {
    button.addEventListener("click", () => {
      editingId = "";
      render();
    });
  });

  listRoot.querySelectorAll("[data-action='save-edit']").forEach((button) => {
    button.addEventListener("click", () => {
      const form = listRoot.querySelector(`[data-edit-form="${button.dataset.id}"]`);

      if (!form) {
        return;
      }

      const title = form.querySelector("[name='title']").value.trim();
      const dueDate = form.querySelector("[name='dueDate']").value;
      const priority = form.querySelector("[name='priority']").value;

      editingId = "";
      updateTodo(button.dataset.id, { title, dueDate, priority }, "Task updated.");
    });
  });
}

function renderTodo(todo) {
  if (editingId === todo.id) {
    return `
      <li class="task-item">
        <div class="edit-grid" data-edit-form="${todo.id}">
          <input name="title" type="text" value="${escapeHtml(todo.title)}" />
          <div class="edit-grid-two">
            <input name="dueDate" type="date" value="${escapeHtml(todo.dueDate || "")}" />
            <select name="priority">
              ${["High", "Medium", "Low"]
                .map(
                  (priority) =>
                    `<option value="${priority}" ${todo.priority === priority ? "selected" : ""}>${priority}</option>`
                )
                .join("")}
            </select>
          </div>
          <div class="task-actions">
            <button class="cancel-button" type="button" data-action="cancel-edit" data-id="${todo.id}">
              Cancel
            </button>
            <button class="save-button" type="button" data-action="save-edit" data-id="${todo.id}">
              Save
            </button>
          </div>
        </div>
      </li>
    `;
  }

  const priorityClass = (todo.priority || "Medium").toLowerCase();
  const formattedDate = todo.dueDate ? formatDate(todo.dueDate) : "No date";

  return `
    <li class="task-item ${todo.completed ? "completed" : ""}">
      <div class="task-item-header">
        <div class="task-item-main">
          <input type="checkbox" data-action="toggle" data-id="${todo.id}" ${todo.completed ? "checked" : ""} />
          <div class="task-body">
            <span class="task-title">${escapeHtml(todo.title)}</span>
            <div class="task-meta">
              <span>${escapeHtml(formattedDate)}</span>
              <span class="priority-badge ${priorityClass}">${escapeHtml(todo.priority || "Medium")}</span>
            </div>
          </div>
        </div>
        <div class="task-actions">
          <button class="task-action" type="button" data-action="edit" data-id="${todo.id}">Edit</button>
          <button class="task-action" type="button" data-action="delete" data-id="${todo.id}">Delete</button>
        </div>
      </div>
    </li>
  `;
}

function filterTodos() {
  if (currentFilter === "active") {
    return todos.filter((todo) => !todo.completed);
  }

  if (currentFilter === "completed") {
    return todos.filter((todo) => todo.completed);
  }

  return todos;
}

function setStatus(message, tone) {
  statusBanner.textContent = message;
  statusBanner.className = `status-banner${tone ? ` ${tone}` : ""}`;
}

function setFormMessage(message, tone) {
  formMessage.textContent = message;
  formMessage.className = `form-message${tone ? ` ${tone}` : ""}`;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function formatDate(value) {
  const date = new Date(`${value}T00:00:00`);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  }).format(date);
}
