# Skill: Todo Multi-Agent Planning Team

## Description

This skill defines a multi-agent workflow for a todo planning application. A team of specialist agents receives a raw to-do list, cleans it, scores it, schedules it, reviews it, and then publishes a final board grouped into `today`, `thisWeek`, and `later`.

## Roles

- `Intake Agent`: cleans the raw to-do text into valid task items.
- `Priority Agent`: adds urgency, importance, priority, and category signals.
- `Scheduling Agent`: builds the first prioritized task board.
- `Review Agent`: checks the board for vague work, overload, and missing ownership details.
- `Coordinator Agent`: merges specialist handoffs and publishes the final board.

## Threads

- `intakeThread`: receives the raw input and returns a cleaned task list.
- `priorityThread`: receives the cleaned task list and returns scored tasks.
- `scheduleThread`: receives scored tasks and returns a draft board.
- `reviewThread`: receives the draft board and returns review warnings or approval.
- `coordinatorThread`: receives all handoffs and returns the final answer.

## Inputs

The workflow receives:

- raw to-do text entered by the learner
- one task per line, or tasks separated by commas or semicolons

Example input:

```text
Submit project update today
Email mentor about review notes
Prepare slides for Friday demo
Buy snacks for study group
```

## Instructions

1. Intake Agent reads the raw to-do input and removes empty or noisy formatting.
2. Intake Agent returns a cleaned task list to `priorityThread`.
3. Priority Agent assigns category, urgency, importance, and priority signals to each task.
4. Priority Agent returns scored tasks to `scheduleThread`.
5. Scheduling Agent places work into `today`, `thisWeek`, and `later`.
6. Scheduling Agent returns the draft board to `reviewThread`.
7. Review Agent checks for overload, vague tasks, and missing ownership details.
8. Review Agent returns warnings or approval to `coordinatorThread`.
9. Coordinator Agent merges the draft board and review findings.
10. Coordinator Agent publishes the final task board and the complete multi-agent workflow record.

## Outputs

The final answer should contain:

- the workflow mode: `multi-agent`
- visible workflow stages across the specialist threads
- named handoff threads for intake, priority, scheduling, review, and coordination
- a final board grouped into `today`, `thisWeek`, and `later`
- review notes when the draft needs clarification

## Success Criteria

- Each role has a matching named thread.
- Each thread has one clear responsibility.
- Every handoff passes a useful output to the next stage.
- Only the `Coordinator Agent` publishes the completed answer.
- The final board is grouped into `today`, `thisWeek`, and `later`.
- Review warnings appear when the plan needs clarification.

## Teaching Note

Students can compare this worked example with the editable `.github/skills/SKILL.md` file. If they rename roles, add or remove threads, or change the handoff rules, the application workflow metadata should also be updated so the implementation still matches the skill contract.
