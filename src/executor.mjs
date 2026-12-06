import { spawn } from 'child_process';
import { createInterface } from 'readline';

export async function executeTool(config, bridgeId, toolName, args) {
  // Call openbot-mcp-bridge.mjs, get response, then kill process
  const NODE = '/var/lib/openbot/.nvm/versions/node/v26.14.0/bin/node';
  const BRIDGE = '/var/lib/openbot/openbot-mcp-bridge.mjs';
  
  return new Promise((resolve, reject) => {
    const bridge = spawn(NODE, [BRIDGE], {
      stdio: ['pipe', 'pipe', 'ignore']
    });
    
    const timeout = setTimeout(() => {
      bridge.kill();
      reject(new Error('Tool execution timeout'));
    }, 60000);
    
    const request = JSON.stringify({
      jsonrpc: '2.0',
      id: 1,
      method: 'tools/call',
      params: { name: toolName, arguments: args }
    });
    
    const rl = createInterface({ input: bridge.stdout });
    
    rl.on('line', (line) => {
      try {
        const response = JSON.parse(line);
        if (response.id === 1) {
          clearTimeout(timeout);
          bridge.kill();
          rl.close();
          
          if (response.error) {
            reject(new Error(response.error.message));
            return;
          }
          
          const text = response.result.content[0].text;
          
          // Bridge returns nested JSON: outer wrapper + inner result
          try {
            const parsed = JSON.parse(text);
            if (parsed.answer) {
              resolve(JSON.parse(parsed.answer));
            } else {
              resolve(parsed);
            }
          } catch {
            resolve(text);
          }
        }
      } catch {}
    });
    
    bridge.on('error', (err) => {
      clearTimeout(timeout);
      reject(err);
    });
    
    bridge.stdin.write(request + '\n');
  });
}
