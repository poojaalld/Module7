const STORAGE_KEY = "figma-design-todo-app";

const defaultTasks = [
  {
    id: createId(),
    title: "Review the Figma Make visual direction",
    notes: "Keep the serif headlines, paper tones, soft borders, and calm layout.",
    category: "Today",
    important: true,
    completed: false
  },
  {
    id: createId(),
    title: "Prepare the demo talking points",
    notes: "Outline what changed in the local project and what still comes next.",
    category: "Work",
    important: false,
    completed: false
  },
  {
    id: createId(),
    title: "Pick up snacks for the study group",
    notes: "Fruit, sparkling water, and one sweet option.",
    category: "Personal",
    important: false,
    completed: true
  }
];

const form = document.querySelector("#task-form");
const titleInput = document.querySelector("#task-title");
const notesInput = document.querySelector("#task-notes");
const categoryInput = document.querySelector("#task-category");
const importantInput = document.querySelector("#task-important");
const groupsRoot = document.querySelector("#task-groups");
const statNodes = document.querySelectorAll("[data-stat]");
const filterButtons = document.querySelectorAll("[data-filter]");
const shortcutButtons = document.querySelectorAll("[data-filter-shortcut]");

let currentFilter = "all";
let tasks = loadTasks();

form.addEventListener("submit", handleSubmit);

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;
    render();
  });
});

shortcutButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filterShortcut;
    render();
  });
});

render();

function handleSubmit(event) {
  event.preventDefault();

  const title = titleInput.value.trim();

  if (!title) {
    return;
  }

  tasks.unshift({
    id: createId(),
    title,
    notes: notesInput.value.trim(),
    category: categoryInput.value,
    important: importantInput.checked,
    completed: false
  });

  form.reset();
  categoryInput.value = "Today";
  persistTasks();
  render();
}

function render() {
  renderFilters();
  renderStats();
  renderGroups();
}

function renderFilters() {
  filterButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.filter === currentFilter);
  });
}

function renderStats() {
  const stats = {
    all: tasks.length,
    active: tasks.filter((task) => !task.completed).length,
    important: tasks.filter((task) => task.important && !task.completed).length,
    completed: tasks.filter((task) => task.completed).length
  };

  statNodes.forEach((node) => {
    node.textContent = String(stats[node.dataset.stat] || 0);
  });
}

function renderGroups() {
  const grouped = [
    ["Today", filterTasks().filter((task) => !task.completed && task.category === "Today")],
    ["Work", filterTasks().filter((task) => !task.completed && task.category === "Work")],
    ["Personal", filterTasks().filter((task) => !task.completed && task.category === "Personal")],
    ["Done", filterTasks().filter((task) => task.completed)]
  ];

  groupsRoot.innerHTML = grouped
    .map(([groupName, items]) => createGroupMarkup(groupName, items))
    .join("");

  groupsRoot.querySelectorAll("[data-action='toggle']").forEach((input) => {
    input.addEventListener("change", () => {
      const task = tasks.find((item) => item.id === input.dataset.id);
      if (!task) {
        return;
      }

      task.completed = input.checked;
      persistTasks();
      render();
    });
  });

  groupsRoot.querySelectorAll("[data-action='important']").forEach((button) => {
    button.addEventListener("click", () => {
      const task = tasks.find((item) => item.id === button.dataset.id);
      if (!task) {
        return;
      }

      task.important = !task.important;
      persistTasks();
      render();
    });
  });

  groupsRoot.querySelectorAll("[data-action='delete']").forEach((button) => {
    button.addEventListener("click", () => {
      tasks = tasks.filter((task) => task.id !== button.dataset.id);
      persistTasks();
      render();
    });
  });

  groupsRoot.querySelectorAll("[data-action='category']").forEach((select) => {
    select.addEventListener("change", () => {
      const task = tasks.find((item) => item.id === select.dataset.id);
      if (!task) {
        return;
      }

      task.category = select.value;
      persistTasks();
      render();
    });
  });
}

function filterTasks() {
  if (currentFilter === "active") {
    return tasks.filter((task) => !task.completed);
  }

  if (currentFilter === "important") {
    return tasks.filter((task) => task.important && !task.completed);
  }

  if (currentFilter === "completed") {
    return tasks.filter((task) => task.completed);
  }

  return tasks;
}

function createGroupMarkup(groupName, items) {
  const content = items.length
    ? `<div class="task-stack">${items.map((task) => createTaskMarkup(task)).join("")}</div>`
    : `<p class="empty-state">No tasks in this view yet.</p>`;

  return `
    <section class="task-group" data-group="${escapeHtml(groupName)}">
      <div class="task-group-header">
        <h3>${escapeHtml(groupName)}</h3>
        <span>${items.length}</span>
      </div>
      ${content}
    </section>
  `;
}

function createTaskMarkup(task) {
  const notesMarkup = task.notes ? `<p class="task-notes">${escapeHtml(task.notes)}</p>` : "";
  const metaMarkup = task.completed
    ? `<span class="done-chip">Completed</span>`
    : `
      <select data-action="category" data-id="${task.id}" aria-label="Change category for ${escapeHtml(task.title)}">
        ${["Today", "Work", "Personal"]
          .map(
            (category) =>
              `<option value="${category}" ${task.category === category ? "selected" : ""}>${category}</option>`
          )
          .join("")}
      </select>
    `;

  return `
    <article class="task-card ${task.completed ? "completed" : ""}">
      <div class="task-card-top">
        <label class="task-check">
          <input type="checkbox" data-action="toggle" data-id="${task.id}" ${task.completed ? "checked" : ""} />
          <span>${escapeHtml(task.title)}</span>
        </label>
        <button
          type="button"
          class="star-button ${task.important ? "active" : ""}"
          data-action="important"
          data-id="${task.id}"
          aria-label="${task.important ? "Remove important flag" : "Mark as important"}"
        >${task.important ? "&#9733;" : "&#9734;"}</button>
      </div>
      ${notesMarkup}
      <div class="task-meta">
        ${metaMarkup}
        <button type="button" class="delete-button" data-action="delete" data-id="${task.id}">Delete</button>
      </div>
    </article>
  `;
}

function loadTasks() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) {
      return [...defaultTasks];
    }

    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) && parsed.length ? parsed : [...defaultTasks];
  } catch {
    return [...defaultTasks];
  }
}

function persistTasks() {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function createId() {
  if (window.crypto && typeof window.crypto.randomUUID === "function") {
    return window.crypto.randomUUID();
  }

  return `task-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
