import { createInterface } from 'readline';

const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
  terminal: false
});

console.error('Ready');

rl.on('line', (line) => {
  console.error('Got:', line);
  const req = JSON.parse(line);
  process.stdout.write(JSON.stringify({
    jsonrpc: '2.0',
    id: req.id,
    result: { test: 'works' }
  }) + '\n');
});
