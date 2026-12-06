# AGY (Antigravity CLI) Workaround

AGY versions 1.3.4–1.5.25 have an MCP tool activation bug: schemas are discovered and written to disk, but tools never become callable in the runtime.

**Symptoms:**
- `~/.gemini/antigravity-cli/mcp/openbot/*.json` files exist
- AGY agent reports "tool not found" or "empty component: mcp_servers"
- MCP server shows as registered in `agy mcp list`

## Workaround: Shell Wrapper

Until AGY fixes tool activation, use direct CLI wrapper instead of MCP protocol.

### Setup (on AGY machine)

**1. Create wrapper script:**

```bash
cat > ~/openbot-tool << 'EOF'
#!/bin/bash
# Usage: openbot-tool <tool.name> <json-args>
tool=$1
args=${2:-"{}"}
ssh user@openbot-host "/path/to/node /path/to/openbot-mcp-bridge.mjs" << JSON
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"$tool","arguments":$args}}
JSON
EOF
chmod +x ~/openbot-tool
```

Replace:
- `user@openbot-host` with your OpenBot SSH details
- `/path/to/node` with Node.js path on OpenBot machine
- `/path/to/openbot-mcp-bridge.mjs` with existing bridge path (if you have one) or clone this repo

**2. Add to AGY instructions:**

```bash
cat >> ~/.gemini/AGENTS.md << 'EOF'

# OpenBot Tools

For openbot.* and openbot_browser.* tools, shell to wrapper:

~/openbot-tool <tool.name> '<json-args>' | jq -r '.result.content[0].text | fromjson'

Examples:
- ~/openbot-tool openbot.list_agents '{}'
- ~/openbot-tool openbot.send_message '{"agentId":"agent-xxx","message":"hello"}'
EOF
```

**3. Remove broken MCP config:**

```bash
agy mcp remove openbot
rm -rf ~/.gemini/antigravity-cli/mcp/openbot
```

### Usage

AGY agent now shells to `~/openbot-tool` instead of using MCP protocol:

```bash
~/openbot-tool openbot.list_agents '{}'
~/openbot-tool openbot_browser.open '{"url":"https://example.com"}'
```

## Alternative: Wait for AGY Fix

Track [AGY issue #1226](https://github.com/google/antigravity-cli/issues/1226) for tool activation fix.

Once fixed:
1. Update AGY: `agy update`
2. Re-add MCP server: `agy mcp add openbot --type stdio -- ssh user@openbot-host npx @chmichae1/openbot-mcp-server`
3. Remove wrapper and AGENTS.md section

## Why This Happens

AGY MCP client writes tool schemas during server discovery but fails to register them as callable in the agent runtime. This affects all MCP servers with many tools over SSH transport.

Other MCP clients (Claude Desktop, Cursor, Cline) unaffected.
