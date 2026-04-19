"use strict";

const fs = require("fs/promises");
const http = require("http");
const path = require("path");
const { readTodos, writeTodos } = require("./store");

const port = Number(process.env.PORT || 4050);
const frontendRoot = path.join(__dirname, "..", "..", "frontend");

const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml; charset=utf-8"
};

const server = http.createServer(async (req, res) => {
  try {
    if (!req.url) {
      sendJson(res, 400, { error: "Missing request URL." });
      return;
    }

    const requestUrl = new URL(req.url, `http://${req.headers.host || `localhost:${port}`}`);

    if (requestUrl.pathname.startsWith("/api/")) {
      await handleApi(req, res, requestUrl);
      return;
    }

    await handleStatic(res, requestUrl.pathname);
  } catch (error) {
    console.error(error);
    sendJson(res, 500, { error: "The server hit an unexpected error." });
  }
});

server.listen(port, () => {
  console.log(`Figma todo app running at http://localhost:${port}`);
});

server.on("error", (error) => {
  if (error.code === "EADDRINUSE") {
    console.error(`Port ${port} is already in use.`);
    console.error(`Start on another port with: $env:PORT=4051; npm.cmd run start`);
    process.exit(1);
  }

  throw error;
});

async function handleApi(req, res, requestUrl) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,PATCH,DELETE,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.writeHead(204);
    res.end();
    return;
  }

  if (req.method === "GET" && requestUrl.pathname === "/api/health") {
    sendJson(res, 200, { ok: true, service: "figma-design-todo-backend" });
    return;
  }

  if (req.method === "GET" && requestUrl.pathname === "/api/todos") {
    const todos = await readTodos();
    sendJson(res, 200, { todos: sortTodos(todos) });
    return;
  }

  if (req.method === "POST" && requestUrl.pathname === "/api/todos") {
    const body = await readJsonBody(req);
    const title = normalizeText(body.title);

    if (!title) {
      sendJson(res, 400, { error: "Task title is required." });
      return;
    }

    const todos = await readTodos();
    const nextTodo = {
      id: createId(),
      title,
      dueDate: normalizeDate(body.dueDate),
      priority: normalizePriority(body.priority),
      completed: false,
      createdAt: new Date().toISOString()
    };

    todos.unshift(nextTodo);
    await writeTodos(todos);
    sendJson(res, 201, { todo: nextTodo, todos: sortTodos(todos) });
    return;
  }

  if (req.method === "POST" && requestUrl.pathname === "/api/todos/clear-completed") {
    const todos = await readTodos();
    const remaining = todos.filter((todo) => !todo.completed);
    await writeTodos(remaining);
    sendJson(res, 200, { todos: sortTodos(remaining) });
    return;
  }

  const todoMatch = requestUrl.pathname.match(/^\/api\/todos\/([^/]+)$/);

  if (todoMatch && req.method === "PATCH") {
    const todoId = decodeURIComponent(todoMatch[1]);
    const body = await readJsonBody(req);
    const todos = await readTodos();
    const index = todos.findIndex((todo) => todo.id === todoId);

    if (index === -1) {
      sendJson(res, 404, { error: "Todo not found." });
      return;
    }

    const current = todos[index];
    const nextTitle = Object.prototype.hasOwnProperty.call(body, "title")
      ? normalizeText(body.title)
      : current.title;

    if (!nextTitle) {
      sendJson(res, 400, { error: "Task title cannot be empty." });
      return;
    }

    todos[index] = {
      ...current,
      title: nextTitle,
      dueDate: Object.prototype.hasOwnProperty.call(body, "dueDate")
        ? normalizeDate(body.dueDate)
        : current.dueDate,
      priority: Object.prototype.hasOwnProperty.call(body, "priority")
        ? normalizePriority(body.priority)
        : current.priority,
      completed: Object.prototype.hasOwnProperty.call(body, "completed")
        ? Boolean(body.completed)
        : current.completed
    };

    await writeTodos(todos);
    sendJson(res, 200, { todo: todos[index], todos: sortTodos(todos) });
    return;
  }

  if (todoMatch && req.method === "DELETE") {
    const todoId = decodeURIComponent(todoMatch[1]);
    const todos = await readTodos();
    const remaining = todos.filter((todo) => todo.id !== todoId);

    if (remaining.length === todos.length) {
      sendJson(res, 404, { error: "Todo not found." });
      return;
    }

    await writeTodos(remaining);
    sendJson(res, 200, { todos: sortTodos(remaining) });
    return;
  }

  sendJson(res, 404, { error: "API route not found." });
}

async function handleStatic(res, pathname) {
  const requestedPath = pathname === "/" ? "/index.html" : pathname;
  const safePath = path.normalize(requestedPath).replace(/^(\.\.[/\\])+/, "");
  const filePath = path.join(frontendRoot, safePath);
  const resolved = path.resolve(filePath);

  if (!resolved.startsWith(path.resolve(frontendRoot))) {
    sendText(res, 403, "Forbidden");
    return;
  }

  try {
    const content = await fs.readFile(resolved);
    const extension = path.extname(resolved).toLowerCase();
    res.writeHead(200, {
      "Content-Type": mimeTypes[extension] || "application/octet-stream"
    });
    res.end(content);
  } catch {
    sendText(res, 404, "Not found");
  }
}

async function readJsonBody(req) {
  const chunks = [];

  for await (const chunk of req) {
    chunks.push(chunk);
  }

  if (!chunks.length) {
    return {};
  }

  const raw = Buffer.concat(chunks).toString("utf8");

  try {
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

function sendJson(res, statusCode, body) {
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8"
  });
  res.end(JSON.stringify(body));
}

function sendText(res, statusCode, body) {
  res.writeHead(statusCode, {
    "Content-Type": "text/plain; charset=utf-8"
  });
  res.end(body);
}

function normalizeText(value) {
  return typeof value === "string" ? value.trim() : "";
}

function normalizeDate(value) {
  if (typeof value !== "string") {
    return "";
  }

  return /^\d{4}-\d{2}-\d{2}$/.test(value.trim()) ? value.trim() : "";
}

function normalizePriority(value) {
  return ["High", "Medium", "Low"].includes(value) ? value : "Medium";
}

function createId() {
  return `todo-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`;
}

function sortTodos(todos) {
  return [...todos].sort((left, right) => right.createdAt.localeCompare(left.createdAt));
}
