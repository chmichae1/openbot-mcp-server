# Contributing

## Development Setup

```bash
git clone https://github.com/chmichae1/openbot-mcp-server.git
cd openbot-mcp-server
```

No dependencies to install - uses Node.js stdlib only.

## Testing

```bash
# Run all tests
node test.mjs

# Test manual tool call
echo '{"jsonrpc":"2.0","id":1,"method":"tools/list"}' | node src/index.mjs

# Test with local OpenBot
node src/index.mjs

# Test with remote OpenBot
node src/index.mjs --url http://localhost:3000 --token test-token
```

## Code Style

- ES modules (`.mjs`)
- No external dependencies
- Minimal abstraction
- Clear error messages

## Adding Tools

Edit `src/tools.mjs`:
```javascript
{
  name: 'openbot.new_tool',
  description: 'Tool description',
  inputSchema: {
    type: 'object',
    properties: {
      param: { type: 'string', description: 'Parameter description' }
    },
    required: ['param']
  }
}
```

Tool execution handled automatically via MCP Bridge agent.

## Pull Requests

1. Test locally with `node test.mjs`
2. Update README if adding features
3. Keep commits focused
4. No version bumps in PR (maintainer handles)

## Issues

Report bugs with:
- OpenBot version
- Node.js version
- MCP client used
- Error logs
- Steps to reproduce
