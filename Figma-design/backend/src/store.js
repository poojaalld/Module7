"use strict";

const fs = require("fs/promises");
const path = require("path");

const dataDirectory = path.join(__dirname, "..", "data");
const dataFile = path.join(dataDirectory, "todos.json");

const defaultTodos = [
  {
    id: "seed-1",
    title: "Finish homepage redesign",
    dueDate: "2026-04-20",
    priority: "High",
    completed: false,
    createdAt: "2026-04-19T09:00:00.000Z"
  },
  {
    id: "seed-2",
    title: "Prepare sprint review notes",
    dueDate: "2026-04-22",
    priority: "Medium",
    completed: false,
    createdAt: "2026-04-19T09:15:00.000Z"
  },
  {
    id: "seed-3",
    title: "Book dentist appointment",
    dueDate: "2026-04-18",
    priority: "Low",
    completed: true,
    createdAt: "2026-04-19T08:30:00.000Z"
  }
];

async function ensureDataFile() {
  await fs.mkdir(dataDirectory, { recursive: true });

  try {
    await fs.access(dataFile);
  } catch {
    await fs.writeFile(dataFile, JSON.stringify(defaultTodos, null, 2));
  }
}

async function readTodos() {
  await ensureDataFile();

  const raw = await fs.readFile(dataFile, "utf8");

  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.map(normalizeTodoRecord) : [...defaultTodos];
  } catch {
    return [...defaultTodos];
  }
}

async function writeTodos(todos) {
  await ensureDataFile();
  await fs.writeFile(dataFile, JSON.stringify(todos, null, 2));
  return todos;
}

module.exports = {
  readTodos,
  writeTodos
};

function normalizeTodoRecord(todo) {
  return {
    id: typeof todo.id === "string" ? todo.id : `todo-${Date.now()}`,
    title: typeof todo.title === "string" ? todo.title : "",
    dueDate: typeof todo.dueDate === "string" ? todo.dueDate : "",
    priority: ["High", "Medium", "Low"].includes(todo.priority) ? todo.priority : "Medium",
    completed: Boolean(todo.completed),
    createdAt: typeof todo.createdAt === "string" ? todo.createdAt : new Date().toISOString()
  };
}
