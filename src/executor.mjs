import { execFile } from 'child_process';
import { promisify } from 'util';

const execFileAsync = promisify(execFile);

export async function executeTool(config, agentId, toolName, args) {
  const NODE = '/var/lib/openbot/.nvm/versions/node/v26.14.0/bin/node';
  const CLI = '/opt/OpenBot/app/resources/cli/openbot-cli.mjs';
  
  const message = `[[mcp-exec]] ${JSON.stringify({ tool: toolName, args })}`;
  
  try {
    const { stdout } = await execFileAsync(
      NODE,
      [CLI, 'run', agentId, '-', '--wait', '--timeout', '60s', '--json'],
      {
        input: message,
        maxBuffer: 10 * 1024 * 1024
      }
    );
    
    const result = JSON.parse(stdout);
    
    if (!result.ok) {
      throw new Error(result.error || 'Tool execution failed');
    }
    
    // Parse answer field
    try {
      return JSON.parse(result.answer);
    } catch {
      return result.answer;
    }
  } catch (err) {
    throw new Error(`Tool execution failed: ${err.message}`);
  }
}
