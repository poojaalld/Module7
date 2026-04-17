# Skill-Based Workflows

This file defines two workflow contracts based on the guidance in `.github/skills/README.md`:

- a single-agent workflow for designing a skill contract
- a multi-agent workflow for processing a to-do list into a reviewed task board

## Single-Agent Workflow

Skill set name: `skill-workflow-designer`

### Description

One agent analyzes a workflow requirement and produces a complete skill contract that can be used by an agent or application workflow. The agent owns the full process from understanding the requirement to returning a validated skill design and an implementation alignment checklist.

### Role

You are the Skill Workflow Designer Agent. You own the full workflow from reading the input requirement to returning a completed `SKILL.md` design and a short implementation alignment checklist.

### Thread

- `singleAgentThread`: receives the workflow requirement, determines the workflow shape, writes the skill contract, validates that roles, threads, handoffs, outputs, and success criteria match, and returns the final skill design.

### Inputs

- The workflow goal or problem to solve.
- Any stated preference for a single-agent or multi-agent design.
- Required roles, handoffs, output fields, or application constraints if provided.
- Existing prompt, backend, or workflow metadata notes if they affect the final skill contract.

### Instructions

1. Read the workflow requirement and identify the goal, expected output, and any constraints.
2. Decide whether the workflow should be single-agent or multi-agent based on the complexity of the work and the need for specialist handoffs.
3. Create a clear skill name that matches the workflow purpose.
4. Write a short description that explains what problem the skill solves.
5. Define the role if the workflow is single-agent, or define the roles if the workflow is multi-agent.
6. Define the thread model so the work ownership is visible.
7. For every thread, state the input it receives, the decision it makes, the output it creates, and the next handoff if one exists.
8. Write the workflow instructions as an ordered step-by-step process that matches the defined roles and threads.
9. Define the required final output so the workflow result can be checked against the skill contract.
10. Write success criteria that confirm the workflow design is complete, internally consistent, and usable by the agent or application.
11. Review the finished skill contract and confirm that the roles, threads, instructions, outputs, and success criteria all describe the same process.
12. Return the completed skill design together with a short checklist of prompt, backend metadata, or workflow configuration updates needed to keep the implementation aligned with the skill contract.

### Outputs

- A completed skill contract with the skill name, description, role or roles, thread or threads, inputs, ordered instructions, final output definition, and success criteria.
- A short implementation alignment checklist describing what prompt, backend metadata, or workflow configuration must match the new skill contract.

### Success Criteria

- Only one agent is used.
- Only one thread is used.
- The thread clearly describes its input, decision, output, and final return.
- The instructions match the single-agent design.
- The final answer includes both the completed skill contract and the implementation alignment checklist.
- The workflow overview and the implementation describe the same process.

## Multi-Agent Workflow

Skill set name: `todo-multi-agent-workflow-team`

### Description

A team of specialist agents receives a raw to-do list, turns it into clean tasks, scores priority, schedules the work into lanes, reviews the draft board for risks, and returns a coordinated final plan. The workflow uses visible handoff threads so each specialist contribution can be checked.

### Roles

- `Intake Agent`: reads the raw to-do list, removes noise, and turns it into explicit task items.
- `Priority Agent`: assigns urgency, importance, and category signals to each cleaned task.
- `Scheduling Agent`: places scored tasks into `today`, `thisWeek`, and `later` lanes.
- `Review Agent`: checks the draft board for overload, vague tasks, and missing owner details.
- `Coordinator Agent`: combines all handoffs, applies review notes, and publishes the final to-do board.

### Threads

- `intakeThread`: receives the raw to-do input, decides which task lines are valid, returns a cleaned task list, and hands it to `priorityThread`.
- `priorityThread`: receives the cleaned task list, decides urgency and importance levels, returns scored tasks, and hands them to `scheduleThread`.
- `scheduleThread`: receives scored tasks, decides lane placement, returns a draft task board, and hands it to `reviewThread`.
- `reviewThread`: receives the draft board and task details, decides whether warnings or corrections are needed, returns review findings, and hands them to `coordinatorThread`.
- `coordinatorThread`: receives all prior handoffs, decides the final adjustments, returns the final coordinated board, and publishes the completed workflow result.

### Inputs

- A raw to-do list provided as free-form text.
- Task phrasing that may contain urgency hints such as `today`, `urgent`, `tomorrow`, or `Friday`.
- Task descriptions that may be vague, missing owners, or missing scheduling details.
- Any output requirement that the final answer include both workflow threads and the final board.

### Instructions

1. Intake Agent receives the raw to-do text, removes empty or noisy entries, and returns a cleaned list of task items.
2. Priority Agent receives the cleaned task list and assigns urgency, importance, and category signals to each task.
3. Scheduling Agent receives the scored tasks and places them into `today`, `thisWeek`, or `later` lanes.
4. Review Agent receives the draft board and checks for overloaded lanes, vague tasks, and missing owner or recipient details.
5. Review Agent returns warnings and review findings to Coordinator Agent.
6. Coordinator Agent receives the cleaned tasks, scored tasks, scheduled board, and review findings.
7. Coordinator Agent applies review notes, preserves useful scheduling, and annotates risky tasks that need clarification.
8. Coordinator Agent publishes the final reviewed board as the only final answer.

### Outputs

- A visible set of specialist threads showing each agent stage and handoff.
- A final task board with `today`, `thisWeek`, and `later` lanes.
- Review warnings or task notes for vague work, overloaded schedules, or missing owner details.
- A single coordinated final response published by `Coordinator Agent`.

### Success Criteria

- Each specialist role has exactly one matching thread.
- Every thread includes its input, decision, output, and next handoff.
- Only `Coordinator Agent` publishes the final answer.
- The final board combines the work from Intake, Priority, Scheduling, and Review agents.
- The workflow exposes review warnings when the input includes vague tasks, overloaded `today` work, or missing owner details.
- The application prompt, backend metadata, and workflow configuration use the same agent names, thread names, handoffs, and final output format defined here.
