import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const CATEGORY_KEYWORDS = [
  { category: "learning", words: ["study", "learn", "read", "practice", "course"] },
  { category: "communication", words: ["email", "call", "message", "reply", "meet"] },
  { category: "delivery", words: ["submit", "send", "publish", "deploy", "share"] },
  { category: "home", words: ["buy", "clean", "cook", "laundry", "snacks"] },
  { category: "planning", words: ["plan", "schedule", "prepare", "outline", "slides"] }
];

const URGENT_WORDS = ["today", "urgent", "asap", "now", "tonight", "deadline"];
const SOON_WORDS = ["tomorrow", "soon", "week", "friday", "monday", "next"];
const VAGUE_WORDS = ["stuff", "things", "misc", "something", "later"];

const singleAgentConfig = {
  id: "single",
  badge: ["Single Agent", "One Thread", "Frontend Only"],
  title: "Single-Agent Skill\nWorkflow Designer",
  lede:
    "A frontend-only view of the skill contract, workflow overview, and thread definition for the single-agent design process. One agent owns the full workflow from requirement to final contract.",
  inputLabel: "Workflow requirement",
  inputHint:
    "This frontend simulates the single-agent workflow in the browser and does not require a backend call.",
  sampleInput: `Design a reusable skill for students who need to turn a workflow requirement into a finished SKILL.md contract.

The workflow should:
- analyze the requirement
- decide the workflow shape
- define the role and thread model
- produce ordered instructions
- return success criteria
- include a short implementation alignment checklist`,
  summary: {
    name: "skill-workflow-designer",
    description:
      "One agent analyzes a workflow requirement and produces a complete skill contract that can be used by an agent or application workflow.",
    output: [
      "Completed skill contract with the skill name, description, role or roles, thread or threads, inputs, ordered instructions, final output definition, and success criteria",
      "Short implementation alignment checklist describing what prompt, backend metadata, or workflow configuration must be updated"
    ],
    success: [
      "Only one agent is used",
      "Only one thread is used",
      "The thread clearly describes its input, decision, output, and final return",
      "The workflow instructions match the single-agent design",
      "The final answer includes both the completed skill contract and the implementation alignment checklist"
    ],
    stats: [
      ["Workflow Mode", "Single-agent"],
      ["Thread Name", "singleAgentThread"],
      ["Thread Count", "1"],
      ["Final Publish", "Direct return"]
    ]
  },
  steps: [
    "Read the workflow requirement and identify the goal, expected output, and any constraints.",
    "Decide whether the workflow should be single-agent or multi-agent based on the complexity of the work and whether specialist handoffs are needed.",
    "Create a clear skill name that matches the workflow purpose.",
    "Write a short description of the problem the skill solves.",
    "Define the role if the workflow is single-agent, or define the roles if the workflow is multi-agent.",
    "Define the thread model so the work ownership is visible.",
    "For every thread, state the input it receives, the decision it makes, the output it creates, and the next handoff if one exists.",
    "Write the workflow instructions as an ordered step-by-step process that matches the roles and threads.",
    "Define the final output so the workflow result can be checked against the skill contract.",
    "Write success criteria that confirm the workflow is complete, internally consistent, and usable.",
    "Review the finished skill contract and confirm that the roles, threads, instructions, outputs, and success criteria all describe the same process.",
    "Return the completed skill design together with a short checklist of prompt, backend metadata, or workflow configuration updates needed to keep the implementation aligned."
  ],
  threads: [
    {
      id: "singleAgentThread",
      name: "singleAgentThread",
      owner: "Skill Workflow Designer Agent",
      purpose:
        "Receive a workflow requirement, design the correct workflow contract, validate that the contract is internally consistent, and return the final skill design.",
      input: [
        "Workflow goal or problem to solve",
        "Expected output and constraints",
        "Any stated preference for single-agent or multi-agent design",
        "Any required roles, handoffs, output fields, or implementation notes"
      ],
      decision: [
        "Determine whether the requirement is best handled as a single-agent or multi-agent workflow",
        "Decide the correct skill name, role structure, thread model, ordered steps, final output definition, and success criteria"
      ],
      output: ["Completed skill contract", "Short implementation alignment checklist"],
      nextHandoff: "None. This thread returns the final answer directly."
    }
  ]
};

const multiAgentConfig = {
  id: "multi",
  badge: ["Multi Agent", "Five Threads", "Frontend Only"],
  title: "Multi-Agent To-Do\nWorkflow Team",
  lede:
    "A frontend-only view of the multi-agent to-do workflow contract. Specialist agents clean the task list, score priority, schedule the work, review risks, and publish a coordinated board.",
  inputLabel: "Raw to-do list",
  inputHint:
    "This frontend simulates visible handoffs across specialist threads and does not require a backend call.",
  sampleInput: `Submit project update today
Email mentor about review notes
Prepare slides for Friday demo
Buy snacks for study group
Read agentic workflow chapter
Plan something for later`,
  summary: {
    name: "todo-multi-agent-workflow-team",
    description:
      "A team of specialist agents receives a raw to-do list, turns it into clean tasks, scores priority, schedules the work into lanes, reviews the draft board for risks, and returns a coordinated final plan.",
    output: [
      "A visible set of specialist threads showing each agent stage and handoff",
      "A final task board with today, thisWeek, and later lanes",
      "Review warnings or task notes for vague work, overloaded schedules, or missing owner details",
      "A single coordinated final response published by Coordinator Agent"
    ],
    success: [
      "Each specialist role has exactly one matching thread",
      "Every thread includes its input, decision, output, and next handoff",
      "Only Coordinator Agent publishes the final answer",
      "The final board combines the work from Intake, Priority, Scheduling, and Review agents",
      "The workflow exposes review warnings when the input includes vague tasks, overloaded today work, or missing owner details"
    ],
    stats: [
      ["Workflow Mode", "Multi-agent"],
      ["Final Thread", "coordinatorThread"],
      ["Thread Count", "5"],
      ["Final Publish", "Coordinator Agent"]
    ]
  },
  steps: [
    "Intake Agent receives the raw to-do text, removes empty or noisy entries, and returns a cleaned list of task items.",
    "Priority Agent receives the cleaned task list and assigns urgency, importance, and category signals to each task.",
    "Scheduling Agent receives the scored tasks and places them into today, thisWeek, or later lanes.",
    "Review Agent receives the draft board and checks for overloaded lanes, vague tasks, and missing owner or recipient details.",
    "Review Agent returns warnings and review findings to Coordinator Agent.",
    "Coordinator Agent receives the cleaned tasks, scored tasks, scheduled board, and review findings.",
    "Coordinator Agent applies review notes, preserves useful scheduling, and annotates risky tasks that need clarification.",
    "Coordinator Agent publishes the final reviewed board as the only final answer."
  ],
  threads: [
    {
      id: "intakeThread",
      name: "intakeThread",
      owner: "Intake Agent",
      purpose:
        "Receive the raw to-do list, remove empty or noisy entries, and return a cleaned task list that later agents can use.",
      input: [
        "Raw to-do text provided as free-form input",
        "Mixed task phrasing that may include empty lines, bullets, commas, or semicolon-separated items"
      ],
      decision: [
        "Determine which lines should be accepted as valid tasks",
        "Normalize the input into explicit task items for downstream processing"
      ],
      output: ["Cleaned task list with one explicit item per task"],
      nextHandoff: "Send the cleaned task list to `priorityThread`."
    },
    {
      id: "priorityThread",
      name: "priorityThread",
      owner: "Priority Agent",
      purpose:
        "Receive the cleaned task list, assign urgency, importance, and category signals, and return scored tasks for scheduling.",
      input: [
        "Cleaned task list from `intakeThread`",
        "Urgency hints such as today, urgent, tomorrow, or Friday"
      ],
      decision: [
        "Determine which tasks are urgent, important, vague, or missing owner details",
        "Assign category and priority signals that can guide scheduling"
      ],
      output: ["Scored task list with urgency, importance, category, and review-risk signals"],
      nextHandoff: "Send scored tasks to `scheduleThread`."
    },
    {
      id: "scheduleThread",
      name: "scheduleThread",
      owner: "Scheduling Agent",
      purpose:
        "Receive scored tasks, place them into time lanes, and produce the first draft of the task board.",
      input: ["Scored task list from `priorityThread`"],
      decision: [
        "Determine whether each task belongs in today, thisWeek, or later",
        "Use priority score first, then urgency hints, to guide placement"
      ],
      output: ["Draft task board with today, thisWeek, and later lanes"],
      nextHandoff: "Send the draft board to `reviewThread`."
    },
    {
      id: "reviewThread",
      name: "reviewThread",
      owner: "Review Agent",
      purpose:
        "Receive the draft board, check it for planning risks, and return findings that the coordinator can use before publishing the final answer.",
      input: [
        "Draft task board from `scheduleThread`",
        "Task details that may reveal vague work, overloaded lanes, or missing owner information"
      ],
      decision: [
        "Determine whether the today lane is overloaded",
        "Identify vague tasks or tasks missing recipient or owner details",
        "Decide whether warnings should be sent to Coordinator Agent"
      ],
      output: ["Review findings and warnings for risky or unclear tasks"],
      nextHandoff: "Send review findings to `coordinatorThread`."
    },
    {
      id: "coordinatorThread",
      name: "coordinatorThread",
      owner: "Coordinator Agent",
      purpose:
        "Receive all specialist handoffs, apply review notes, and publish the final coordinated task board as the only final answer.",
      input: [
        "Cleaned tasks from `intakeThread`",
        "Scored tasks from `priorityThread`",
        "Draft board from `scheduleThread`",
        "Review findings from `reviewThread`"
      ],
      decision: [
        "Determine which review notes must be applied before publication",
        "Preserve useful scheduling while annotating risky tasks that need clarification",
        "Decide the final coordinated board that should be returned"
      ],
      output: [
        "Final reviewed board with today, thisWeek, and later lanes",
        "Final coordinated response for the learner"
      ],
      nextHandoff: "None. This thread publishes the final answer directly."
    }
  ]
};

const configs = {
  single: singleAgentConfig,
  multi: multiAgentConfig
};

function App() {
  const [mode, setMode] = useState("single");
  const [inputByMode, setInputByMode] = useState({
    single: singleAgentConfig.sampleInput,
    multi: multiAgentConfig.sampleInput
  });
  const [selectedStepByMode, setSelectedStepByMode] = useState({ single: 0, multi: 0 });
  const [isRunningByMode, setIsRunningByMode] = useState({ single: false, multi: false });
  const [hasRunByMode, setHasRunByMode] = useState({ single: false, multi: false });
  const [completedStepsByMode, setCompletedStepsByMode] = useState({ single: [], multi: [] });
  const [resultByMode, setResultByMode] = useState({ single: null, multi: null });
  const [expandedThreadByMode, setExpandedThreadByMode] = useState({
    single: "singleAgentThread",
    multi: "intakeThread"
  });

  const config = configs[mode];
  const selectedStep = selectedStepByMode[mode];
  const isRunning = isRunningByMode[mode];
  const hasRun = hasRunByMode[mode];
  const completedSteps = completedStepsByMode[mode];
  const result = resultByMode[mode];
  const expandedThread = expandedThreadByMode[mode];

  function updateInput(value) {
    setInputByMode((current) => ({ ...current, [mode]: value }));
  }

  function updateSelectedStep(stepIndex) {
    setSelectedStepByMode((current) => ({ ...current, [mode]: stepIndex }));

    if (mode === "multi") {
      setExpandedThreadByMode((current) => ({
        ...current,
        [mode]: getThreadIdForStep(stepIndex)
      }));
    }
  }

  function runWorkflow() {
    if (isRunning) {
      return;
    }

    const currentInput = inputByMode[mode];

    setIsRunningByMode((current) => ({ ...current, [mode]: true }));
    setHasRunByMode((current) => ({ ...current, [mode]: true }));
    setCompletedStepsByMode((current) => ({ ...current, [mode]: [] }));
    setSelectedStepByMode((current) => ({ ...current, [mode]: 0 }));
    setExpandedThreadByMode((current) => ({
      ...current,
      [mode]: mode === "single" ? "singleAgentThread" : "intakeThread"
    }));
    setResultByMode((current) => ({
      ...current,
      [mode]: mode === "single" ? buildSingleAgentResult(currentInput) : buildMultiAgentResult(currentInput)
    }));

    config.steps.forEach((_, index) => {
      window.setTimeout(() => {
        setSelectedStepByMode((current) => ({ ...current, [mode]: index }));
        if (mode === "multi") {
          setExpandedThreadByMode((current) => ({
            ...current,
            [mode]: getThreadIdForStep(index)
          }));
        }
        setCompletedStepsByMode((current) => {
          const next = current[mode].includes(index) ? current[mode] : [...current[mode], index];
          return { ...current, [mode]: next };
        });

        if (index === config.steps.length - 1) {
          setIsRunningByMode((current) => ({ ...current, [mode]: false }));
        }
      }, index * 350);
    });
  }

  return (
    <main className={mode === "multi" ? "app-shell multi-mode" : "app-shell"}>
      <section className="hero">
        <div className="hero-copy">
          <p className="kicker">Agentic Manual Frontend</p>
          <h1 className="hero-title">
            {config.title.split("\n").map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h1>
          <p className="lede">{config.lede}</p>
          <nav className="mode-switch" aria-label="Workflow mode">
            <button
              type="button"
              className={mode === "single" ? "mode-pill active" : "mode-pill"}
              onClick={() => setMode("single")}
            >
              Single-Agent
            </button>
            <button
              type="button"
              className={mode === "multi" ? "mode-pill active" : "mode-pill"}
              onClick={() => setMode("multi")}
            >
              Multi-Agent To-Do
            </button>
          </nav>
        </div>
        <div className="hero-card">
          {config.badge.map((item) => (
            <span className="chip" key={item}>
              {item}
            </span>
          ))}
          <dl>
            <div>
              <dt>Skill</dt>
              <dd>{config.summary.name}</dd>
            </div>
            <div>
              <dt>Primary Owner</dt>
              <dd>{config.threads[config.threads.length - 1].owner}</dd>
            </div>
            <div>
              <dt>Return</dt>
              <dd>{mode === "single" ? "Skill contract + checklist" : "Reviewed board + visible handoffs"}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="workspace">
        <article className="panel input-panel">
          <div className="panel-header">
            <p className="section-tag">Input</p>
            <h2>{config.inputLabel}</h2>
          </div>
          <textarea
            value={inputByMode[mode]}
            onChange={(event) => updateInput(event.target.value)}
            aria-label={config.inputLabel}
          />
          <div className="controls">
            <button className="run-button" type="button" onClick={runWorkflow} disabled={isRunning}>
              {isRunning ? "Running workflow..." : "Run workflow"}
            </button>
            <p className="hint">{config.inputHint}</p>
          </div>
        </article>

        <article className="panel overview-panel">
          <div className="panel-header">
            <p className="section-tag">Overview</p>
            <h2>Workflow contract</h2>
          </div>
          <p>{config.summary.description}</p>
          <div className="stats-grid">
            {config.summary.stats.map(([label, value]) => (
              <Metric key={label} label={label} value={value} />
            ))}
          </div>
          <div className="output-block">
            <h3>Final output</h3>
            <ul>
              {config.summary.output.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="run-summary">
            <h3>Run status</h3>
            <p>
              {isRunning
                ? `The workflow is executing step ${selectedStep + 1} of ${config.steps.length}.`
                : hasRun
                  ? `Workflow complete. ${completedSteps.length} of ${config.steps.length} steps finished.`
                  : `Press Run workflow to simulate the ${mode === "single" ? "single-agent" : "multi-agent"} process.`}
            </p>
          </div>
        </article>
      </section>

      <section className={mode === "multi" ? "content-grid multi-content-grid" : "content-grid"}>
        <article className="panel steps-panel">
          <div className="panel-header">
            <p className="section-tag">Instructions</p>
            <h2>{mode === "single" ? "Single-agent workflow steps" : "Multi-agent workflow steps"}</h2>
          </div>
          <div className="step-list">
            {config.steps.map((step, index) => (
              <button
                key={step}
                type="button"
                className={getStepClassName(index, selectedStep, completedSteps, hasRun)}
                onClick={() => updateSelectedStep(index)}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{step}</strong>
              </button>
            ))}
          </div>
        </article>

        <article className="panel detail-panel">
          <div className="panel-header">
            <p className="section-tag">Current Step</p>
            <h2>Execution detail</h2>
          </div>
          <div className="focus-card">
            <span className="focus-index">
              {completedSteps.includes(selectedStep) ? "Completed step" : "Current step"} {selectedStep + 1}
            </span>
            <p>{config.steps[selectedStep]}</p>
          </div>
          <div className={mode === "multi" ? "thread-stack" : ""}>
            {config.threads.map((thread) => (
              <ThreadCard
                key={thread.id}
                thread={thread}
                compact={mode === "multi"}
                collapsible={mode === "multi"}
                expanded={expandedThread === thread.id}
                onToggle={() =>
                  setExpandedThreadByMode((current) => ({
                    ...current,
                    [mode]: current[mode] === thread.id ? "" : thread.id
                  }))
                }
              />
            ))}
          </div>
        </article>
      </section>

      {mode === "multi" && result ? <MultiAgentOutputs result={result} /> : null}
    </main>
  );
}

function buildSingleAgentResult(input) {
  const lines = countMeaningfulLines(input);

  return {
    summary: `Designed a single-agent workflow contract from ${lines} requirement input segment${lines === 1 ? "" : "s"}.`
  };
}

function buildMultiAgentResult(input) {
  const parsed = parseTodos(input);
  const scored = enrichTodos(parsed);
  const board = buildBoard(scored);
  const review = reviewPlan(scored, board);
  const adjustedBoard = adjustBoard(board, review);

  return {
    cleanedTasks: parsed,
    board: adjustedBoard,
    review,
    coordinatorMessage: review.warnings.length
      ? `Coordinator Agent published the final board with ${review.warnings.length} review note${review.warnings.length === 1 ? "" : "s"} so risky tasks stay visible.`
      : "Coordinator Agent published the final board with no review warnings."
  };
}

function parseTodos(rawText) {
  return rawText
    .split(/\r?\n|;|,/)
    .map((line) => line.trim().replace(/^[-*]\s*/, ""))
    .filter(Boolean)
    .map((title, index) => ({
      id: `task-${index + 1}`,
      title
    }));
}

function enrichTodos(tasks) {
  return tasks.map((task) => {
    const lowerTitle = task.title.toLowerCase();
    const urgency = getSignalScore(lowerTitle, URGENT_WORDS, 3) + getSignalScore(lowerTitle, SOON_WORDS, 1);
    const importance = /submit|send|deliver|deadline|exam|project|client|manager/.test(lowerTitle) ? 3 : 1;
    const priority = Math.min(5, Math.max(1, urgency + importance));
    const category = getCategory(lowerTitle);
    const isVague = VAGUE_WORDS.some((word) => lowerTitle.includes(word)) || task.title.length < 8;
    const needsOwner = /call|email|meet|message|send/.test(lowerTitle) && !/to |with |for /.test(lowerTitle);

    return {
      ...task,
      category,
      priority,
      urgency,
      isVague,
      needsOwner,
      notes: []
    };
  });
}

function getSignalScore(value, words, score) {
  return words.some((word) => value.includes(word)) ? score : 0;
}

function getCategory(value) {
  const match = CATEGORY_KEYWORDS.find((entry) => entry.words.some((word) => value.includes(word)));
  return match ? match.category : "general";
}

function buildBoard(tasks) {
  return tasks.reduce(
    (board, task) => {
      if (task.priority >= 4 || task.urgency >= 3) {
        board.today.push(task);
      } else if (task.priority >= 2 || task.urgency > 0) {
        board.thisWeek.push(task);
      } else {
        board.later.push(task);
      }

      return board;
    },
    { today: [], thisWeek: [], later: [] }
  );
}

function reviewPlan(tasks, board) {
  const warnings = [];
  const vagueTasks = tasks.filter((task) => task.isVague);
  const missingOwnerTasks = tasks.filter((task) => task.needsOwner);

  if (board.today.length > 4) {
    warnings.push("Today has more than four tasks; consider moving lower priority work.");
  }

  if (vagueTasks.length) {
    warnings.push(`Clarify vague tasks: ${vagueTasks.map((task) => task.title).join(", ")}.`);
  }

  if (missingOwnerTasks.length) {
    warnings.push(`Add recipient or owner details for: ${missingOwnerTasks.map((task) => task.title).join(", ")}.`);
  }

  return {
    warnings
  };
}

function adjustBoard(board, review) {
  if (!review.warnings.length) {
    return board;
  }

  return Object.fromEntries(
    Object.entries(board).map(([lane, tasks]) => [
      lane,
      tasks.map((task) => ({
        ...task,
        notes: [
          ...task.notes,
          ...(task.isVague ? ["Clarify the exact action."] : []),
          ...(task.needsOwner ? ["Add recipient or owner."] : [])
        ]
      }))
    ])
  );
}

function countMeaningfulLines(input) {
  return input
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean).length;
}

function getStepClassName(index, selectedStep, completedSteps, hasRun) {
  const classes = ["step-item"];

  if (index === selectedStep) {
    classes.push("active");
  }

  if (completedSteps.includes(index)) {
    classes.push("done");
  } else if (hasRun && index > selectedStep) {
    classes.push("queued");
  }

  return classes.join(" ");
}

function getThreadIdForStep(stepIndex) {
  if (stepIndex <= 0) {
    return "intakeThread";
  }

  if (stepIndex === 1) {
    return "priorityThread";
  }

  if (stepIndex === 2) {
    return "scheduleThread";
  }

  if (stepIndex <= 4) {
    return "reviewThread";
  }

  return "coordinatorThread";
}

function ThreadCard({ thread, compact = false, collapsible = false, expanded = false, onToggle }) {
  if (collapsible) {
    return (
      <article className={expanded ? "thread-card compact collapsible expanded" : "thread-card compact collapsible"}>
        <button type="button" className="thread-toggle" onClick={onToggle} aria-expanded={expanded}>
          <div className="thread-toggle-copy">
            <h3>{thread.name}</h3>
            <p className="thread-owner">{thread.owner}</p>
          </div>
          <span className="thread-chevron">{expanded ? "-" : "+"}</span>
        </button>
        {expanded ? (
          <div className="thread-body">
            <p>{thread.purpose}</p>
            <DetailGroup title="Input" items={thread.input} />
            <DetailGroup title="Decision" items={thread.decision} />
            <DetailGroup title="Output" items={thread.output} />
            <div className="detail-group">
              <h4>Next handoff</h4>
              <p>{thread.nextHandoff}</p>
            </div>
          </div>
        ) : null}
      </article>
    );
  }

  return (
    <div className={compact ? "thread-card compact" : "thread-card"}>
      <h3>{thread.name}</h3>
      <p className="thread-owner">{thread.owner}</p>
      <p>{thread.purpose}</p>
      <DetailGroup title="Input" items={thread.input} />
      <DetailGroup title="Decision" items={thread.decision} />
      <DetailGroup title="Output" items={thread.output} />
      <div className="detail-group">
        <h4>Next handoff</h4>
        <p>{thread.nextHandoff}</p>
      </div>
    </div>
  );
}

function MultiAgentOutputs({ result }) {
  const lanes = [
    ["today", "Today"],
    ["thisWeek", "This Week"],
    ["later", "Later"]
  ];

  return (
    <section className="outputs-grid">
      <article className="panel board-panel">
        <div className="panel-header">
          <p className="section-tag">Final Board</p>
          <h2>Task board</h2>
        </div>
        <div className="board-grid">
          {lanes.map(([key, label]) => (
            <div className="lane-card" key={key}>
              <h3>{label}</h3>
              {result.board[key].length ? (
                <ul className="task-list">
                  {result.board[key].map((task) => (
                    <li key={task.id} className="task-card">
                      <strong>{task.title}</strong>
                      <span>
                        {task.category} | P{task.priority}
                      </span>
                      {task.notes.length ? <em>{task.notes.join(" ")}</em> : null}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="empty-state">No tasks in this lane.</p>
              )}
            </div>
          ))}
        </div>
      </article>

      <article className="panel review-panel">
        <div className="panel-header">
          <p className="section-tag">Review</p>
          <h2>Warnings and notes</h2>
        </div>
        {result.review.warnings.length ? (
          <ul className="warning-list">
            {result.review.warnings.map((warning) => (
              <li key={warning}>{warning}</li>
            ))}
          </ul>
        ) : (
          <p className="empty-state">No review warnings were generated for this run.</p>
        )}
      </article>

      <article className="panel coordinator-panel">
        <div className="panel-header">
          <p className="section-tag">Coordinator</p>
          <h2>Final response</h2>
        </div>
        <p>{result.coordinatorMessage}</p>
        <p className="coordinator-subtext">
          Final handoff includes {result.cleanedTasks.length} cleaned task{result.cleanedTasks.length === 1 ? "" : "s"} across the visible specialist threads.
        </p>
      </article>
    </section>
  );
}

function Metric({ label, value }) {
  return (
    <div className="metric">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function DetailGroup({ title, items }) {
  return (
    <div className="detail-group">
      <h4>{title}</h4>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
