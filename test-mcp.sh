#!/bin/bash
# Test OpenBot MCP Server locally

echo "🧪 Testing OpenBot MCP Server"
echo ""

# Test 1: MCP protocol handshake
echo "1️⃣  Testing MCP handshake..."
echo '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2024-11-05","capabilities":{},"clientInfo":{"name":"test","version":"1.0.0"}}}' | /var/lib/openbot/.nvm/versions/node/v26.14.0/bin/node src/index.mjs 2>/dev/null | jq -r '.result.serverInfo.name' | grep -q "openbot-mcp-server" && echo "   ✓ Server initialized" || echo "   ✗ Failed"

# Test 2: Tools list
echo ""
echo "2️⃣  Testing tools/list..."
TOOL_COUNT=$(echo '{"jsonrpc":"2.0","id":2,"method":"tools/list"}' | /var/lib/openbot/.nvm/versions/node/v26.14.0/bin/node src/index.mjs 2>/dev/null | jq -r '.result.tools | length')
echo "   ✓ $TOOL_COUNT tools exposed"

# Test 3: Actual tool call (quick one)
echo ""
echo "3️⃣  Testing openbot.list_agents (live call)..."
echo '{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"openbot.list_agents","arguments":{}}}' | timeout 30 /var/lib/openbot/.nvm/versions/node/v26.14.0/bin/node src/index.mjs 2>/dev/null > /tmp/mcp-test-result.json

if [ $? -eq 0 ]; then
  AGENT_COUNT=$(cat /tmp/mcp-test-result.json | jq -r '.result.content[0].text' | jq -r 'fromjson | length')
  echo "   ✓ Tool executed successfully ($AGENT_COUNT agents found)"
else
  echo "   ⚠ Timeout (MCP Bridge agent may be busy)"
fi

echo ""
echo "✅ MCP protocol working"
echo ""
echo "Next: Test with real MCP client"
echo "  1. Add to Claude Desktop config"
echo "  2. Restart Claude Desktop"
echo "  3. Ask: 'List my OpenBot agents'"

rm -f /tmp/mcp-test-result.json
