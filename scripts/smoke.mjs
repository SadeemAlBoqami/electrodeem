import { spawn } from 'node:child_process';
import { setTimeout as delay } from 'node:timers/promises';
const port = 3217;
const child = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '-p', String(port)], {stdio:'pipe'});
let output = '';
child.stdout.on('data', chunk => output += chunk);
child.stderr.on('data', chunk => output += chunk);
try {
  let ready = false;
  for (let i = 0; i < 40; i++) {
    if (child.exitCode !== null) throw new Error(output);
    try { await fetch(`http://127.0.0.1:${port}/en`); ready = true; break; } catch { await delay(250); }
  }
  if (!ready) throw new Error('Application did not start: ' + output);
  for (const path of ['/en','/ar','/en/services','/ar/projects','/en/about','/en/contact','/ar/inquiry']) {
    const response = await fetch(`http://127.0.0.1:${port}${path}`);
    if (!response.ok) throw new Error(`${path}: ${response.status}`);
    const html = await response.text();
    if (!html.includes('ElectroDeem')) throw new Error(`${path}: missing brand`);
    console.log(path + ' OK');
  }
} finally { child.kill(); }
