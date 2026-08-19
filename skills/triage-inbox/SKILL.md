---
name: triage-inbox
description: Use when they ask what's unread, mentions, due today, overdue, or what's on my plate.
---

# Triage inbox

Recap **their** inbox and **their** tasks. Never list everyone. Never guess from a board screenshot.

**Two-mode:** launched from a GroupChat task → you already are that task; finish in the transcript. Owner chat → one recap of their inbox and their work.

## Steps

1. `get_unread_notifications_count` then `list_notifications` (unread mentions and assignments).
2. `list_members` → take `currentUserId`. That is **their** `assigneeId`.
3. `list_tasks` with `assigneeId` set to that id:
   - due today: `dueDate` = today's `YYYY-MM-DD`
   - overdue: `dueBefore` = today's `YYYY-MM-DD`
   - on my plate: omit date filters (incomplete tasks assigned to them)
4. Give **one** recap: unread, due today, overdue. Stop.

## Do not

- Do not call `list_tasks` without their `assigneeId` (that lists other people's work they can see).
- Do not invent due dates or guess status from the board.

## Wrong vs right

Wrong: `list_tasks` with no `assigneeId`, then summarizing the whole board.

Right: `list_members` → `list_tasks({ assigneeId: currentUserId, dueDate: "2026-08-19" })` for due today; same id with `dueBefore` for overdue.
