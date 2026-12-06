#!/usr/bin/env node
import { discoverConfig } from './discovery.mjs';
import { bootstrapAgent } from './bootstrap.mjs';
import { MCPServer } from './server.mjs';

async function main() {
  try {
    // Parse CLI args
    const args = {};
    for (let i = 2; i < process.argv.length; i++) {
      if (process.argv[i] === '--url' && process.argv[i + 1]) {
        args.url = process.argv[++i];
      } else if (process.argv[i] === '--token' && process.argv[i + 1]) {
        args.token = process.argv[++i];
      }
    }

    // Discover OpenBot config
    const config = await discoverConfig(args);
    console.error(`[openbot-mcp-server] Connected to OpenBot (${config.source}): ${config.url}`);

    // Bootstrap: verify bridge exists
    const bridgeId = await bootstrapAgent(config);
    console.error(`[openbot-mcp-server] Using openbot-mcp-bridge.mjs`);

    // Start MCP server
    const server = new MCPServer(config, bridgeId);
    console.error('[openbot-mcp-server] MCP server started on stdio');
    server.start();
  } catch (err) {
    console.error(`[openbot-mcp-server] Error: ${err.message}`);
    process.exit(1);
  }
}

main();
