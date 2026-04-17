# Multi-Agent Workflow

Skill set name: `todo-multi-agent-workflow-team`

## Description

A team of specialist agents receives a raw to-do list, turns it into clean tasks, scores priority, schedules the work into lanes, reviews the draft board for risks, and returns a coordinated final plan. The workflow uses visible handoff threads so each specialist contribution can be checked.

## Roles

- `Intake Agent`: reads the raw to-do list, removes noise, and turns it into explicit task items.
- `Priority Agent`: assigns urgency, importance, and category signals to each cleaned task.
- `Scheduling Agent`: places scored tasks into `today`, `thisWeek`, and `later` lanes.
- `Review Agent`: checks the draft board for overload, vague tasks, and missing owner details.
- `Coordinator Agent`: combines all handoffs, applies review notes, and publishes the final to-do board.

## Threads

- `intakeThread`: raw to-do input to cleaned task list.
- `priorityThread`: cleaned tasks to scored tasks.
- `scheduleThread`: scored tasks to draft board.
- `reviewThread`: draft board to review findings.
- `coordinatorThread`: all handoffs to final coordinated response.

## Inputs

- A raw to-do list provided as free-form text.
- Task phrasing that may contain urgency hints such as `today`, `urgent`, `tomorrow`, or `Friday`.
- Task descriptions that may be vague, missing owners, or missing scheduling details.
- Any output requirement that the final answer include both workflow threads and the final board.

## Workflow Instructions

1. Intake Agent receives the raw to-do text, removes empty or noisy entries, and returns a cleaned list of task items.
2. Priority Agent receives the cleaned task list and assigns urgency, importance, and category signals to each task.
3. Scheduling Agent receives the scored tasks and places them into `today`, `thisWeek`, or `later` lanes.
4. Review Agent receives the draft board and checks for overloaded lanes, vague tasks, and missing owner or recipient details.
5. Review Agent returns warnings and review findings to Coordinator Agent.
6. Coordinator Agent receives the cleaned tasks, scored tasks, scheduled board, and review findings.
7. Coordinator Agent applies review notes, preserves useful scheduling, and annotates risky tasks that need clarification.
8. Coordinator Agent publishes the final reviewed board as the only final answer.

## Final Output

The final answer must contain:

- A visible set of specialist threads showing each agent stage and handoff.
- A final task board with `today`, `thisWeek`, and `later` lanes.
- Review warnings or task notes for vague work, overloaded schedules, or missing owner details.
- A single coordinated final response published by `Coordinator Agent`.

## Success Criteria

- Each specialist role has exactly one matching thread.
- Every thread includes its input, decision, output, and next handoff.
- Only `Coordinator Agent` publishes the final answer.
- The final board combines the work from Intake, Priority, Scheduling, and Review agents.
- The workflow exposes review warnings when the input includes vague tasks, overloaded `today` work, or missing owner details.
- The workflow overview and the implementation describe the same process.
