import { existsSync } from 'fs';

export async function bootstrapAgent(config) {
  // Package uses existing openbot-mcp-bridge.mjs directly
  // No agent bootstrap needed - bridge is standalone MCP server
  
  const BRIDGE = '/var/lib/openbot/openbot-mcp-bridge.mjs';
  
  if (!existsSync(BRIDGE)) {
    throw new Error(
      'openbot-mcp-bridge.mjs not found.\n\n' +
      'Expected at: /var/lib/openbot/openbot-mcp-bridge.mjs\n\n' +
      'This package requires the existing OpenBot MCP bridge.\n' +
      'If you created it earlier, verify the path matches.'
    );
  }
  
  return 'bridge'; // Signal to use bridge directly
}
