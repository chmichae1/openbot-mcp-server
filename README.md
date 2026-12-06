# OpenBot MCP Server

> Bridge your OpenBot agents to any MCP client. One line of config, 28 tools, zero friction.

<div align="center">

[![npm version](https://img.shields.io/npm/v/@chmichae1/openbot-mcp-server)](https://www.npmjs.com/package/@chmichae1/openbot-mcp-server)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

**✅ Published to npm** – Install instantly with `npx @chmichae1/openbot-mcp-server`

</div>

## Why This Exists

OpenBot is powerful. MCP clients (Claude Desktop, Cursor, Cline) are everywhere. This connects them.

**What you get:**
- Talk to your OpenBot agents from Claude Desktop
- Schedule routines, generate images, automate browsers
- Zero boilerplate. Add 3 lines to config, restart, done.

**What you don't get:**
- npm dependency hell (zero deps, Node.js stdlib only)
- Manual setup pain (auto-discovers local OpenBot)
- SSH tunnel headaches (works local or remote)

## Quick Start

**Package is live on npm.** No manual install needed—`npx` downloads automatically.

### 5-Second Setup (Local)

Add to `~/.config/Claude/claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "openbot": {
      "command": "npx",
      "args": ["@chmichae1/openbot-mcp-server"]
    }
  }
}
```

Restart Claude Desktop. Ask: *"List my OpenBot agents"*

Done. 28 tools, zero config.

### Cross-Machine Setup (SSH)

MCP client on laptop, OpenBot on server? SSH tunnel:

```json
{
  "mcpServers": {
    "openbot": {
      "command": "ssh",
      "args": ["user@openbot-host", "npx", "@chmichae1/openbot-mcp-server"]
    }
  }
}
```

Same zero-config magic, over the network.

## What You Can Do

### 🤖 Agent Swarm
Create, message, coordinate multiple OpenBot agents from your MCP client.

```
"Create 3 OpenBot agents: Researcher, Writer, Editor"
"Send Researcher: analyze crypto market trends"
"Get me Writer's last response"
```

### 🎨 Media Generation
Generate images and videos without leaving your workflow.

```
"Generate image: cyberpunk city at sunset"
"Create 10-second video: waves crashing on beach"
```

### 🌐 Browser Automation
Drive browsers on your OpenBot server remotely.

```
"Open Twitter in OpenBot browser"
"Screenshot the current page"
"Click the Sign In button"
```

### 📅 Scheduled Work
Set routines that run on OpenBot's schedule, report back to you.

```
"Create routine: check Hacker News top stories every morning"
"List all my active routines"
```

### 🧠 Persistent Memory
Your OpenBot agents remember. Search their memories from anywhere.

```
"What does Zeus remember about the trading algorithm?"
"Save this finding to Hermes's memory"
```

## Full Tool List

<details>
<summary><b>28 tools organized by domain</b></summary>

**Agent Management** (6 tools)
- `list_agents`, `create_agent`, `read_agent`, `update_agent`, `delete_agent`, `send_message`

**Tasks & Conversations** (2 tools)
- `list_tasks`, `read_task`

**Media Generation** (2 tools)
- `create_image`, `create_video`

**Memory** (4 tools)
- `search_memories`, `remember`, `update_memory`, `forget_memory`

**Routines** (6 tools)
- `create_routine`, `list_routines`, `read_routine`, `update_routine`, `delete_routine`, `run_routine`

**Browser Automation** (7 tools)
- `open`, `list_tabs`, `close_tab`, `snapshot`, `navigate`, `click`, `type`

**Files** (1 tool)
- `attach_files_to_response`

</details>

## How It Works

```
MCP Client ──┬─> npx @chmichae1/openbot-mcp-server
             │
             ├─> Discovers local OpenBot config
             │   (/var/lib/openbot/.config/OpenBot/automation/)
             │
             ├─> Finds "MCP Bridge" agent (you create once)
             │
             └─> Routes MCP calls → OpenBot CLI → back to you
```

**First run:** Package guides you to create "MCP Bridge" agent (30 seconds, one-time).

**After that:** Everything just works.

## Troubleshooting

### AGY Users (Antigravity CLI)

AGY has an MCP bug (tools discovered but not callable). 

👉 See [AGY_WORKAROUND.md](AGY_WORKAROUND.md) for shell wrapper.

### "MCP Bridge agent not found"

**First-time setup** (do once):

1. Open OpenBot UI
2. Create agent:
   - Name: `MCP Bridge`
   - Title: `Executes OpenBot tools for MCP clients`
   - Description: `Internal executor for the OpenBot MCP server. Receives tool call requests from external AI agents via MCP, executes them through tools.openbot.tool_call, and returns JSON results.`
3. Toggle "Local scripts" on
4. Restart MCP client

Agent persists. Never do this again.

### "No OpenBot config found"

**Local:** Must run on machine with OpenBot installed.

**Remote:** Use flags:
```json
["@chmichae1/openbot-mcp-server", "--url", "https://openbot.example.com", "--token", "your-token"]
```

Or env vars: `OPENBOT_URL`, `OPENBOT_TOKEN`

## Contributing

Found a bug? Want a feature? PRs welcome.

**Ideas we'd love:**
- Support for more MCP clients (Windsurf, Zed, etc.)
- WebSocket transport for lower latency
- OpenBot plugin that auto-creates MCP Bridge agent
- Tool usage analytics dashboard

See [CONTRIBUTING.md](CONTRIBUTING.md) for dev setup.

## Credits

Built for the OpenBot community. Zero dependencies, MIT licensed, open forever.

Inspired by everyone shipping agents that actually work.

## Links

- [OpenBot](https://github.com/nightly-labs/openbot)
- [MCP Protocol](https://modelcontextprotocol.io)
- [Installation Guide](INSTALL.md)
- [Issues & Feedback](https://github.com/chmichae1/openbot-mcp-server/issues)

---

**Star this repo** if it saved you time. **Open an issue** if it didn't.
