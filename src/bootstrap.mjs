import { execFile } from 'child_process';
import { promisify } from 'util';

const execFileAsync = promisify(execFile);

export async function bootstrapAgent(config) {
  // OpenBot CLI doesn't expose agent creation API
  // Use CLI to list agents and find MCP Bridge
  // If missing, user must create it manually
  
  const NODE = '/var/lib/openbot/.nvm/versions/node/v26.14.0/bin/node';
  const CLI = '/opt/OpenBot/app/resources/cli/openbot-cli.mjs';
  
  try {
    const { stdout } = await execFileAsync(NODE, [CLI, 'list', '--json']);
    const result = JSON.parse(stdout);
    
    if (!result.ok) {
      throw new Error('Failed to list agents via CLI');
    }
    
    const bridge = result.agents.find(a => a.name === 'MCP Bridge');
    
    if (!bridge) {
      throw new Error(
        'MCP Bridge agent not found.\n\n' +
        'Create it manually:\n' +
        '1. Open OpenBot UI\n' +
        '2. Create new agent:\n' +
        '   Name: MCP Bridge\n' +
        '   Title: Executes OpenBot tools for MCP clients\n' +
        '   Description: Internal executor for the OpenBot MCP server. ' +
        'Receives tool call requests from external AI agents via MCP, ' +
        'executes them through tools.openbot.tool_call, and returns JSON results.\n' +
        '3. Enable "Local scripts" for the agent\n' +
        '4. Restart MCP client'
      );
    }
    
    return bridge.id;
  } catch (err) {
    throw new Error(`Failed to bootstrap agent: ${err.message}`);
  }
}
