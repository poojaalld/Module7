# Figma Design

This folder contains the design reference files plus a runnable end-to-end todo
application built from that visual direction.

## Design References

- `index.html` and `styles.css` are the original local recreation of the public
  Figma Sites design.
- `todo.html` is the earlier local page with the Figma Make embed.
- `assets/`, `thumbnail.png`, `thumbnail-large.png`, and `todo-thumbnail.png`
  are kept as local visual references.

## End-to-End Todo App

The real app now lives in:

- `frontend/` - Figma-inspired UI
- `backend/` - Node server, JSON API, and file persistence

### Features

- Create, edit, complete, prioritize, recategorize, and delete tasks
- Clear all completed tasks
- Backend persistence in `backend/data/todos.json`
- Frontend served directly by the backend at `http://localhost:4050`

### Run The App

1. Open PowerShell in `Figma-design/backend`
2. Run:

   ```powershell
   npm.cmd run start
   ```

3. Open:

   ```text
   http://localhost:4050
   ```

### Useful Commands

```powershell
npm.cmd run check
npm.cmd run dev
```

You can also run the same app from `Figma-design/frontend` if that is the
folder you already opened in the terminal:

```powershell
npm.cmd run start
```
