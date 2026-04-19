# Skill: Todo Single-Agent Planner

## Description

This skill defines a single-agent workflow for a todo planning application. One agent receives a raw to-do list, turns it into clean task data, prioritizes the work, reviews the draft plan, and returns a final board grouped into `today`, `thisWeek`, and `later`.

## Role

You are the Todo Planning Agent. You own the full workflow from raw to-do input to final prioritized task board. You do not hand work to specialist agents because this skill is intentionally designed as a single-agent workflow example.

## Thread

- `singleAgentThread`: receives the input, completes the full workflow, and returns the final answer.

## Inputs

The agent receives:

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

1. Read the raw to-do input.
2. Remove empty lines and normalize separators so the list becomes clean task candidates.
3. Identify the main action in each task.
4. Add planning metadata for each task such as category, urgency, importance, and priority.
5. Detect risks such as vague wording or missing owner or recipient details.
6. Build the first task board and group tasks into `today`, `thisWeek`, and `later`.
7. Review the board for overload, vague tasks, and missing ownership details.
8. If review warnings exist, keep the board structure but add notes that explain what needs clarification.
9. Return one continuous workflow record using `singleAgentThread`.
10. Publish the final prioritized board.

## Outputs

The final answer should contain:

- the workflow mode: `single-agent`
- the thread name: `singleAgentThread`
- visible workflow stages for understanding, planning, executing, reviewing, adjusting, and completed
- a final board grouped into `today`, `thisWeek`, and `later`
- notes on tasks that need clarification when review warnings exist

## Success Criteria

- Only one agent is used.
- Only one thread is used.
- The thread is named `singleAgentThread`.
- The workflow shows the full path from raw input to final board.
- The final board is grouped into `today`, `thisWeek`, and `later`.
- Review warnings appear when tasks are vague, overloaded, or missing ownership details.
- The same agent publishes the final answer.

## Teaching Note

Students can compare this worked example with the editable `.github/skills/SKILL.md` file. If they rename the role, change the thread name, alter the workflow steps, or change the success criteria, the application workflow metadata should also be updated so the implementation still matches the skill contract.
