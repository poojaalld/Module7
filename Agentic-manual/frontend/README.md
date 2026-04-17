# Agentic Manual Frontend

This frontend-only app visualizes both manual workflows described in:

- `.github/skills/SKILL.md`
- `Agentic-manual/single-agent-workflow.md`
- `Agentic-manual/singleAgentThread`
- `Agentic-manual/multi-agent-workflow.md`
- `Agentic-manual/intakeThread`
- `Agentic-manual/priorityThread`
- `Agentic-manual/scheduleThread`
- `Agentic-manual/reviewThread`
- `Agentic-manual/coordinatorThread`

## Install

Run these commands from `Agentic-manual/frontend`:

```bash
npm install
```

## Start

```bash
npm run dev
```

The Vite dev server runs on `http://localhost:5175`.

## Build

```bash
npm run build
```

## What the UI does

- Lets you switch between the single-agent workflow and the multi-agent to-do workflow.
- Lets you edit either the workflow requirement text or the raw to-do list.
- Includes a `Run workflow` button that simulates each workflow in the browser.
- Shows the workflow contract, thread details, success criteria, and implementation checklist for both modes.
