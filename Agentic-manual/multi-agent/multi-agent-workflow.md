# Multi-Agent Workflow For The To-Do Application

This file is the worked manual example for the multi-agent todo application shown in the demo.

Use it to explain what a multi-agent workflow looks like when specialist agents collaborate through named handoff threads before a coordinator publishes the final plan.

## Workflow Summary

- Workflow type: `multi-agent`
- Application: to-do planning
- Agent count: `5`
- Thread count: `5`
- Final publishing thread: `coordinatorThread`
- Final output: a prioritized board grouped into `today`, `thisWeek`, and `later`

## Why This Is A Multi-Agent Workflow

In this design, different agents own different parts of the work:

- `Intake Agent` cleans the raw input
- `Priority Agent` scores and categorizes tasks
- `Scheduling Agent` builds the first board
- `Review Agent` checks for risks and mistakes
- `Coordinator Agent` merges the handoffs and publishes the final result

This pattern makes the handoffs visible so learners can compare specialist lanes against the single-thread single-agent approach.

## Workflow Stages

### 1. Intake

The Intake Agent reads the raw to-do text, removes empty lines, normalizes separators, and returns a clean task list.

Expected result:

- all valid tasks are captured
- noisy formatting is removed
- the list is ready for scoring

### 2. Priority Planning

The Priority Agent studies the cleaned tasks and assigns category, urgency, importance, and priority signals.

Expected result:

- each task is enriched with planning metadata
- the scheduling stage receives scored tasks

### 3. Scheduling

The Scheduling Agent builds the first board and places tasks into:

- `today`
- `thisWeek`
- `later`

Expected result:

- urgent or high-priority items go to `today`
- medium-priority items go to `thisWeek`
- lower-priority items go to `later`

### 4. Review

The Review Agent checks the draft board for:

- overloaded `today` lanes
- vague tasks
- missing owner or recipient details

Expected result:

- warnings are returned when the plan needs clarification
- the draft is approved if no issues are found

### 5. Coordination

The Coordinator Agent receives all specialist handoffs, keeps the useful task placement, applies review notes, and publishes the final board.

Expected result:

- the final board includes the benefit of each specialist contribution
- only the coordinator publishes the completed answer

## Thread Map

- `intakeThread`: raw input to cleaned task list
- `priorityThread`: cleaned task list to scored tasks
- `scheduleThread`: scored tasks to draft board
- `reviewThread`: draft board to review warnings
- `coordinatorThread`: all handoffs to final answer

## Example Input

```text
Submit project update today
Email mentor about review notes
Prepare slides for Friday demo
Buy snacks for study group
Read agentic workflow chapter
Plan something for later
```

## Example Output Shape

```json
{
  "mode": "multi-agent",
  "threadName": "coordinatorThread",
  "board": {
    "today": [],
    "thisWeek": [],
    "later": []
  }
}
```

## Success Criteria

- Each specialist has a visible thread.
- Every thread has a clear input, decision, output, and handoff.
- Only the `Coordinator Agent` publishes the final answer.
- The final result contains a board grouped into `today`, `thisWeek`, and `later`.
- Learners can compare specialist handoffs against the single-agent workflow.
