---
name: delegate-agent
description: Use when they want Cursor or an agent on a task, "do it at 2pm", or "when X is done give this to Cursor".
---

# Delegate an agent

Pick exactly one verb. A due date alone does not start an agent. Do not `create_task` to "track" a run that already is a task.

**Two-mode:** launched from a GroupChat task → you already are that task; finish in the transcript (do not create a second ticket). Owner chat → operate on the task they named.

## Decision tree

| They said | Tool | Meaning |
| --- | --- | --- |
| Give this to Sarah / I'll take it | `assign_task` | Human owner only. `assigneeId` is a person from `list_members`, or `none`. |
| Have Cursor do this / start the agent | `assign_task_to_agent` | Launch **now**. `add_comment` first with the brief; follow the existing thread. `forceNew` only if the run failed/expired or they asked for a restart. |
| Have Cursor do this at 3 / tomorrow at 9 | `schedule_auto_assign_agent` | Launch at the due instant. Set `dueDate` (`YYYY-MM-DD`), `dueTime` (`HH:MM` 24h), and IANA `timezone` in the same call if needed. |
| When X is done, give this to Cursor / Sarah | `set_task_dependency` | WHEN the other task hits a stage (or completes) → THEN exactly one of person (`assignToUserId`) or agent (`assignToAgentName`). |
| Notify me / ping GrokBot when this finishes | `subscribe_notify` | Who-chip only — inbox, voice, or webhook. Does not reassign. `list_notifies` / `unsubscribe_notify` to inspect or remove. |

Call `list_agents` when they name an agent. Call `list_tasks` to resolve the other task for a WHEN.

## Do not

- Do not `assign_task` with an agent id.
- Do not `assign_task_to_agent` when they named a later time.
- Do not `update_task` a due date and assume an agent will start.

## Wrong vs right

Wrong: `assign_task_to_agent` now for "have Cursor do this at 3" in `Pacific/Auckland`.

Right: `schedule_auto_assign_agent` with `dueTime: "15:00"` and `timezone: "Pacific/Auckland"` (and `dueDate` if the day is not already set).
