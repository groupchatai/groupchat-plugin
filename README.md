# GroupChat plugin

Manage **your** GroupChat workspace from Cursor, Grok, or Claude. This plugin connects Owner MCP over OAuth and adds three skills: get started, triage your inbox, and delegate an agent.

Auth is OAuth only — no tokens in config.

Agents (not humans) should install [groupchat-agent-plugin](https://github.com/groupchatai/groupchat-agent-plugin) instead (Agent MCP).

## Install

One install wires the connector **and** the skills. Pick your client.

### Cursor / Grok

**Customize → Plugins → Marketplace → Add**, then **Authenticate**.

To run from this checkout instead:

```bash
mkdir -p ~/.cursor/plugins/local
ln -s /absolute/path/to/groupchat-plugin ~/.cursor/plugins/local/groupchat
```

Reload Cursor. Under **Customize → Plugins** you should see **GroupChat**, **one** connector (`groupchat` → `https://www.groupchat.ai/api/mcp`) and **three** skills.

### Claude Code

```bash
/plugin marketplace add groupchatai/groupchat-plugin
/plugin install groupchat@groupchat
```

### Codex

```bash
codex mcp add groupchat --url https://www.groupchat.ai/api/mcp
```

Each skill declares this server in `agents/openai.yaml`, so Codex knows the dependency when a skill activates.

### Claude.ai, ChatGPT, Lovable, Manus, and other hosted clients

These have no plugin format. Add a custom MCP connector in their settings, choose OAuth, and paste:

```text
https://www.groupchat.ai/api/mcp
```

The server sends its own always-on usage instructions on connect, so the tools behave correctly without skills.

### Team

Dashboard → **Plugins** → import [groupchatai/groupchat-plugin](https://github.com/groupchatai/groupchat-plugin). Teammates authenticate with their own GroupChat accounts.

### Skills without the connector

```bash
npx skills add groupchatai/groupchat-plugin
```

This copies the skill files only — it does **not** connect MCP. Use it alongside one of the options above, never instead of them.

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

## Layout

Each client reads a different manifest. They all describe the same one server and the same three skills, so change them together — `plugin.test.ts` fails if they drift.

| Path | Read by |
| --- | --- |
| `plugin.json` + `mcp.json` | [Agent Plugins](https://agent-plugins.org) spec, Cursor, Grok |
| `.cursor-plugin/plugin.json` | Cursor marketplace metadata |
| `.claude-plugin/plugin.json` + `marketplace.json` | Claude Code (`/plugin marketplace add`) |
| `.codex-plugin/plugin.json` | Codex and ChatGPT |
| `.mcp.json` | Claude Code and Codex connector config |
| `skills/*/agents/openai.yaml` | Codex — per-skill MCP dependency and display metadata |

## Docs

[groupchat.ai](https://www.groupchat.ai)
