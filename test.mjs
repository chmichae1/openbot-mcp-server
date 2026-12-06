#!/usr/bin/env node
import { discoverConfig } from './src/discovery.mjs';
import { bootstrapAgent } from './src/bootstrap.mjs';

async function test() {
  console.log('🧪 Testing OpenBot MCP Server\n');

  try {
    // Test 1: Config discovery
    console.log('1️⃣  Testing config discovery...');
    const config = await discoverConfig({});
    console.log(`   ✓ Config found (${config.source}): ${config.url}\n`);

    // Test 2: Agent bootstrap
    console.log('2️⃣  Testing MCP Bridge agent bootstrap...');
    const agentId = await bootstrapAgent(config);
    console.log(`   ✓ Agent ready: ${agentId}\n`);

    // Test 3: MCP protocol
    console.log('3️⃣  Testing MCP protocol...');
    const { MCPServer } = await import('./src/server.mjs');
    const server = new MCPServer(config, agentId);
    
    // Test tools/list
    const listRequest = {
      jsonrpc: '2.0',
      id: 1,
      method: 'tools/list'
    };
    const listResponse = await server.handleRequest(listRequest);
    const toolCount = listResponse.result.tools.length;
    console.log(`   ✓ ${toolCount} tools exposed\n`);

    // Test tools/call
    console.log('4️⃣  Testing tool execution (openbot.list_agents)...');
    const callRequest = {
      jsonrpc: '2.0',
      id: 2,
      method: 'tools/call',
      params: {
        name: 'openbot.list_agents',
        arguments: {}
      }
    };
    const callResponse = await server.handleRequest(callRequest);
    if (callResponse.error) {
      throw new Error(callResponse.error.message);
    }
    const agents = JSON.parse(callResponse.result.content[0].text);
    console.log(`   ✓ Tool executed successfully (${agents.length} agents)\n`);

    console.log('✅ All tests passed!\n');
    console.log('Ready to use:');
    console.log('  npx @chmichae1/openbot-mcp-server\n');
    
    process.exit(0);
  } catch (err) {
    console.error(`\n❌ Test failed: ${err.message}\n`);
    process.exit(1);
  }
}

test();
