# Installation Guide

## Prerequisites

- OpenBot server installed and running
- Node.js 18+ (for MCP client)
- MCP client (Claude Desktop, Cursor, Cline)

## Setup Steps

### 1. Create MCP Bridge Agent (One-time)

Open OpenBot UI and create new agent with:

```
Name: MCP Bridge
Title: Executes OpenBot tools for MCP clients
Description: Internal executor for the OpenBot MCP server. Receives tool call requests from external AI agents via MCP, executes them through tools.openbot.tool_call, and returns JSON results.
```

**Important:** Enable "Local scripts" toggle.

### 2. Configure MCP Client

#### Local OpenBot (same machine)

**Claude Desktop** - Edit `~/.config/Claude/claude_desktop_config.json`:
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

**Cursor** - Edit `.cursor/mcp_config.json` in workspace:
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

#### Remote OpenBot (different machine)

**SSH tunnel (recommended):**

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

Replace `user@openbot-host` with your OpenBot server SSH credentials.

**Direct connection:**

```json
{
  "mcpServers": {
    "openbot": {
      "command": "npx",
      "args": [
        "@chmichae1/openbot-mcp-server",
        "--url", "https://your-openbot.example.com",
        "--token", "your-api-token"
      ]
    }
  }
}
```

**Or use environment variables:**
```bash
export OPENBOT_URL="https://your-openbot.example.com"
export OPENBOT_TOKEN="your-token"
```

### 3. Restart MCP Client

Restart Claude Desktop/Cursor/Cline to load the server.

### 4. Test

In your MCP client, try:
- "List my OpenBot agents"
- "Create a new OpenBot agent called Test"

## Verification

The package logs to stderr:
```
[openbot-mcp-server] Connected to OpenBot (local): http://127.0.0.1:43613
[openbot-mcp-server] MCP Bridge agent ready: agent-xxx
[openbot-mcp-server] MCP server started on stdio
```

Check MCP client logs for connection status.
