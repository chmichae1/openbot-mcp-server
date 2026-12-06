# OpenBot MCP Server

Connect any MCP client (Claude Desktop, Cursor, Cline) to your OpenBot instance.

## Features

- ✅ **28 OpenBot tools** exposed via MCP protocol
- ✅ **Zero manual setup** for local OpenBot instances
- ✅ **Remote OpenBot** support over network
- ✅ **Auto-bootstraps** MCP Bridge agent on first run
- ✅ **npm package** - no git clone needed

## Quick Start

### Local OpenBot (same machine)

**Claude Desktop** (`~/.config/Claude/claude_desktop_config.json`):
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

**Cursor** (`.cursor/mcp_config.json`):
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

Restart your MCP client. Done.

### Remote OpenBot (over network)

**Option 1: SSH tunnel (recommended)**

For MCP client on different machine than OpenBot:

```json
{
  "mcpServers": {
    "openbot": {
      "command": "ssh",
      "args": [
        "user@openbot-host",
        "npx",
        "@chmichae1/openbot-mcp-server"
      ]
    }
  }
}
```

SSH connects to OpenBot machine, runs package there with auto-discovered local config.

**Option 2: Direct connection**

```json
{
  "mcpServers": {
    "openbot": {
      "command": "npx",
      "args": [
        "@chmichae1/openbot-mcp-server",
        "--url", "https://openbot.example.com",
        "--token", "your-openbot-api-token"
      ]
    }
  }
}
```

**Or use environment variables:**
```bash
export OPENBOT_URL="https://openbot.example.com"
export OPENBOT_TOKEN="your-token"
```

## Available Tools

### Agent Management
- `openbot.list_agents` - List all agents
- `openbot.create_agent` - Create new agent
- `openbot.read_agent` - Get agent details
- `openbot.update_agent` - Update agent config
- `openbot.delete_agent` - Delete agent
- `openbot.send_message` - Send message to agent

### Tasks & Conversations
- `openbot.list_tasks` - List agent tasks
- `openbot.read_task` - Get task details

### Media Generation
- `openbot.create_image` - Generate images
- `openbot.create_video` - Generate videos

### Memory
- `openbot.search_memories` - Search agent memories
- `openbot.remember` - Save memory
- `openbot.update_memory` - Update memory
- `openbot.forget_memory` - Delete memory

### Routines (Scheduled Tasks)
- `openbot.create_routine` - Create scheduled routine
- `openbot.list_routines` - List routines
- `openbot.read_routine` - Get routine details
- `openbot.update_routine` - Update routine
- `openbot.delete_routine` - Delete routine
- `openbot.run_routine` - Manually trigger routine

### Files
- `openbot.attach_files_to_response` - Attach files to response

### Browser Automation
- `openbot_browser.open` - Open URL in browser
- `openbot_browser.list_tabs` - List open tabs
- `openbot_browser.close_tab` - Close tab
- `openbot_browser.snapshot` - Take screenshot
- `openbot_browser.navigate` - Navigate to URL
- `openbot_browser.click` - Click element
- `openbot_browser.type` - Type text into element

## How It Works

1. **Discovery**: Finds OpenBot config (local auto-discovery or remote URL/token)
2. **Bootstrap**: Locates existing "MCP Bridge" agent via OpenBot CLI
3. **Execution**: Translates MCP `tools/call` → OpenBot CLI → returns result

**Note:** MCP Bridge agent must exist before first use. The package will guide you through manual creation if missing.

## Troubleshooting

### AGY (Antigravity CLI) Users

AGY 1.3.4–1.5.25 has MCP tool activation bug. Tools discovered but not callable.

**Workaround:** See [AGY_WORKAROUND.md](AGY_WORKAROUND.md) for shell wrapper setup.

### "No OpenBot config found"

**Local setup:**
- Must run on machine with OpenBot installed
- Config path: `/var/lib/openbot/.config/OpenBot/automation/`

**Remote setup:**
- Use `--url` and `--token` flags
- Or set `OPENBOT_URL` and `OPENBOT_TOKEN` env vars

### "MCP Bridge agent not found"

**First-time setup:**
1. Open OpenBot UI
2. Create new agent:
   - Name: `MCP Bridge`
   - Title: `Executes OpenBot tools for MCP clients`
   - Description: `Internal executor for the OpenBot MCP server. Receives tool call requests from external AI agents via MCP, executes them through tools.openbot.tool_call, and returns JSON results.`
3. Enable "Local scripts" toggle for the agent
4. Restart MCP client

This is one-time setup. The agent persists across OpenBot restarts.

### Tool calls timeout

- MCP Bridge agent may be busy
- Check agent status: `openbot.list_agents`
- Restart MCP client

## Development

**Clone repo:**
```bash
git clone https://github.com/chmichae1/openbot-mcp-server.git
cd openbot-mcp-server
```

**Test locally:**
```bash
node src/index.mjs --url http://localhost:3000 --token test-token
```

**Test tool call (stdin):**
```bash
echo '{"jsonrpc":"2.0","id":1,"method":"tools/list"}' | node src/index.mjs
```

## License

MIT - see [LICENSE](LICENSE)

## Links

- [OpenBot](https://github.com/nightly-labs/openbot)
- [MCP Protocol](https://modelcontextprotocol.io)
- [Issues](https://github.com/chmichae1/openbot-mcp-server/issues)
