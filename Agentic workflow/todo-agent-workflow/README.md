# To-Do Agentic Workflow Demo

This demo shows agentic workflows with a small to-do planner. It is separate from the document summarization lab and runs without API keys.

Students can compare:

- **Manual multi-agent to-do app**: the app uses the newly created `Agentic-manual/multi-agent` skill, workflow map, and thread model to explain how the team workflow is structured.
- **Skill-driven to-do app**: a reusable skill contract defines how one agent should work, which thread it should use, and what output it should publish.
- **Single-agent workflow**: one agent reads, plans, executes, reviews, adjusts, and completes the task plan in one continuous thread.
- **Multi-agent workflow**: specialized agents create separate handoff threads, then a coordinator merges the work.

## Structure

- `backend/` - Express API with simulated workflow endpoints.
- `frontend/` - Vite + React app with `/manual-multi-agent`, `/skill-agent`, `/single-agent`, and `/multi-agent` routes.

## Running The Demo

1. Backend
   ```powershell
   cd "Agentic workflow/todo-agent-workflow/backend"
   npm.cmd install
   npm.cmd run start
   ```
   The API listens on `http://localhost:4010`.

   If you see `EADDRINUSE: address already in use :::4010`, the backend is already running. Use the existing server, or stop it:

   ```powershell
   netstat -ano | Select-String ':4010'
   Stop-Process -Id <PID>
   ```

   You can also start a second copy on another port:

   ```powershell
   $env:PORT=4011
   npm.cmd run start
   ```

2. Frontend
   ```powershell
   cd "Agentic workflow/todo-agent-workflow/frontend"
   npm.cmd install
   npm.cmd run dev
   ```
   Open `http://localhost:5174/manual-multi-agent`, `http://localhost:5174/skill-agent`, `http://localhost:5174/single-agent`, or `http://localhost:5174/multi-agent`.

   On Windows PowerShell, use `npm.cmd` instead of `npm` if you see `npm.ps1 cannot be loaded because running scripts is disabled on this system`.

## Instructor Script

1. Start at `/manual-multi-agent`.
2. Paste or load the sample to-do list.
3. Run the workflow and explain how the new `Agentic-manual/multi-agent` files map to the visible team workflow.
4. Move to `/skill-agent`.
5. Run the same input and explain the difference between the skill contract, the agent, and the `singleAgentThread`.
6. Move to `/single-agent`.
7. Run the same input and point out the one continuous workflow thread.
8. Move to `/multi-agent`.
9. Run the same input and compare the original multi-agent demo against the manual-driven multi-agent app.
10. Open `.github/skills/SKILL.md` and show how changing agent roles, scoring rules, thread names, or review criteria changes what programmers should implement in the workflow metadata.

## API

- `POST /api/single-agent/todos`
- `POST /api/skill-agent/todos`
- `POST /api/manual-multi-agent/todos`
- `POST /api/multi-agent/todos`

All endpoints accept:

```json
{
  "text": "Prepare slides tomorrow\nEmail mentor\nBuy snacks"
}
```

All endpoints return workflow stages, thread records, and a final task board grouped into `today`, `thisWeek`, and `later`.

The skill-driven endpoint also returns:

- `skill`: the reusable workflow contract
- `agent`: the worker that follows the contract
- `threadModel`: the explanation for why the workflow uses `singleAgentThread`

The manual multi-agent endpoint also returns:

- `skill`: the multi-agent team contract
- `workflowBlueprint`: the thread map and publication model taken from the manual workflow structure
