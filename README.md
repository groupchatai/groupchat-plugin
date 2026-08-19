# GroupChat plugin

Manage **your** GroupChat workspace from Cursor, Grok, or Claude. This plugin connects Owner MCP over OAuth and adds three skills: get started, triage your inbox, and delegate an agent.

Auth is OAuth only — no tokens in config.

## Install

### Marketplace (public)

1. Publish this repo at [cursor.com/marketplace/publish](https://cursor.com/marketplace/publish).
2. In Cursor: **Customize → Plugins → Marketplace → Add**. In Grok: **Settings → Plugins → Marketplace → Add**.
3. **Authenticate** and pick your workspace.

### Local (from this checkout)

```bash
mkdir -p ~/.cursor/plugins/local
ln -s /absolute/path/to/groupchat-plugin ~/.cursor/plugins/local/groupchat
```

Reload Cursor. Open **Customize → Plugins**, find **GroupChat**, then **Authenticate**. You should see **one** connector (`groupchat` → `https://www.groupchat.ai/api/mcp`) and **three** skills: `get-started`, `triage-inbox`, `delegate-agent`.

### Team

Dashboard → **Plugins** → import [groupchatai/groupchat-plugin](https://github.com/groupchatai/groupchat-plugin). Teammates authenticate with their own GroupChat accounts.

## Connect

After install, complete the OAuth prompt. You act as **yourself** in the workspace you pick on the consent screen.

If tools look empty, reconnect and confirm the workspace. Do not add Agent MCP (`/api/agent/mcp`) — this plugin is Owner MCP only.

## What's included

| Piece | Role |
| --- | --- |
| Owner MCP | `https://www.groupchat.ai/api/mcp` — your tasks, boards, inbox, and agents |
| `get-started` | Connect, pick a workspace, confirm boards load |
| `triage-inbox` | Unread, mentions, due today, overdue, what's on your plate |
| `delegate-agent` | Human owner vs launch now vs launch at due time vs when-X-then-Y |

## Docs

[groupchat.ai](https://www.groupchat.ai)
