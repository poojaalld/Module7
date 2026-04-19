# Single-Agent Workflow For The To-Do Application

This file is the worked manual example for the todo application shown in the demo.

Use it to explain what a single-agent workflow looks like when one agent owns the entire process from raw task input to final prioritized board.

## Workflow Summary

- Workflow type: `single-agent`
- Application: to-do planning
- Agent count: `1`
- Thread count: `1`
- Thread name: `singleAgentThread`
- Final output: a prioritized board grouped into `today`, `thisWeek`, and `later`

## Why This Is A Single-Agent Workflow

In this design, one agent does all of the following work in one continuous thread:

- understands the raw to-do text
- plans and scores the tasks
- builds the first board
- reviews the result for risks
- adjusts the board notes if needed
- returns the final answer

There are no specialist handoffs and no separate coordinator because the same agent owns the full lifecycle.

## Workflow Stages

### 1. Understanding

The agent reads the raw input text, removes empty lines, normalizes separators, and converts the messy text into clean task candidates.

Expected result:

- all tasks are captured as individual items
- blank lines or separators are removed
- the cleaned list is ready for planning

### 2. Planning

The agent studies each task and adds useful planning signals such as:

- category
- urgency
- importance
- priority
- risk flags such as vague wording or missing owner details

Expected result:

- each task is enriched with planning metadata
- the agent has enough information to place tasks on a board

### 3. Executing

The agent creates the first task board and places work into:

- `today`
- `thisWeek`
- `later`

Expected result:

- urgent or high-priority items go to `today`
- medium-priority items go to `thisWeek`
- lower-priority items go to `later`

### 4. Reviewing

The agent checks the board for common planning issues such as:

- too many tasks in `today`
- vague tasks
- missing owner or recipient details

Expected result:

- review warnings are created when the plan needs clarification
- the board is approved if no warnings are found

### 5. Adjusting

The agent keeps the useful task placement but adds notes to risky items when review warnings exist.

Expected result:

- tasks that need clarification get review notes
- the plan becomes easier for the learner to improve

### 6. Completed

The agent returns:

- the full single workflow history
- the single thread record
- the final prioritized board

Expected result:

- the learner can see the complete reasoning path in one place
- the workflow ends with one final answer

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
  "mode": "single-agent",
  "threadName": "singleAgentThread",
  "board": {
    "today": [],
    "thisWeek": [],
    "later": []
  }
}
```

## Success Criteria

- Exactly one agent owns the full workflow.
- Exactly one thread is visible in the application.
- The thread name is `singleAgentThread`.
- The workflow includes understanding, planning, executing, reviewing, adjusting, and completed stages.
- The final result contains a board grouped into `today`, `thisWeek`, and `later`.
- The same agent both reviews and publishes the final answer.
