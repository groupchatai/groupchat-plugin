---
name: get-started
description: Use when they just installed the GroupChat plugin, need to connect or authenticate, pick a workspace, or tools look empty.
---

# Get started with GroupChat

Connect Owner MCP, confirm you are the signed-in human, then list their boards.

**Two-mode:** launched from a GroupChat task → you already are that task; finish in the transcript. Owner chat → manage their workspace via MCP.

## Steps

1. **Authenticate.** Use the client's Authenticate / Connect prompt for the `groupchat` connector (`https://www.groupchat.ai/api/mcp`). OAuth only — no tokens in config.
2. **You are them.** Tools act as the signed-in human. Call `list_members` and use `currentUserId` as their id.
3. **`list_projects`.** Confirm boards load.

If `list_projects` is empty or tools fail: ask them to reconnect and pick the right workspace on the consent screen. Do not invent project ids.

## Do not

- Do not connect Agent MCP (`https://www.groupchat.ai/api/agent/mcp`). This plugin is Owner MCP only.
- Do not `create_task` a demo ticket unless they ask.

## Wrong vs right

Wrong: `create_task` with `projectId: "GroupChat"` (a name) or connecting Agent MCP to "fix" empty tools.

Right: Authenticate Owner MCP → `list_projects` → use the returned `id` when they later create or move work.
