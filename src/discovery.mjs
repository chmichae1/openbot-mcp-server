#!/usr/bin/env node
import { readFile } from 'fs/promises';
import { existsSync } from 'fs';

export async function discoverConfig(cliArgs) {
  // Priority: CLI args > env vars > local config
  
  if (cliArgs.url && cliArgs.token) {
    return {
      url: cliArgs.url,
      token: cliArgs.token,
      source: 'cli'
    };
  }

  if (process.env.OPENBOT_URL && process.env.OPENBOT_TOKEN) {
    return {
      url: process.env.OPENBOT_URL,
      token: process.env.OPENBOT_TOKEN,
      source: 'env'
    };
  }

  // Try local OpenBot config
  const urlPath = '/var/lib/openbot/.config/OpenBot/automation/url';
  const headersPath = '/var/lib/openbot/.config/OpenBot/automation/headers';

  if (existsSync(urlPath) && existsSync(headersPath)) {
    try {
      const url = (await readFile(urlPath, 'utf-8')).trim();
      const headers = await readFile(headersPath, 'utf-8');
      
      // Extract token from Authorization header
      const authMatch = headers.match(/Authorization:\s*Bearer\s+([^\s\n]+)/i);
      if (!authMatch) {
        throw new Error('No Authorization header in local config');
      }

      return {
        url,
        token: authMatch[1],
        source: 'local'
      };
    } catch (err) {
      throw new Error(`Failed to read local OpenBot config: ${err.message}`);
    }
  }

  throw new Error(
    'No OpenBot config found.\n' +
    'Options:\n' +
    '  1. Run on OpenBot machine (auto-discovers /var/lib/openbot/.config/OpenBot/automation/)\n' +
    '  2. Use --url and --token flags\n' +
    '  3. Set OPENBOT_URL and OPENBOT_TOKEN environment variables'
  );
}
