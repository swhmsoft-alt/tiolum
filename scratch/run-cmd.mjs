// scratch/run-cmd.mjs — 后台执行命令并把退出码/输出落盘，规避终端捕获异常。
// 用法：node scratch/run-cmd.mjs <outPrefix> <cmd...>
import { spawn } from 'node:child_process';
import fs from 'node:fs';

const [prefix, ...args] = process.argv.slice(2);
const cmd = args.join(' ');
const child = spawn(cmd, { shell: true, cwd: process.cwd(), env: process.env });
let out = '';
child.stdout.on('data', (d) => (out += d.toString()));
child.stderr.on('data', (d) => (out += d.toString()));
child.on('close', (code) => {
  fs.writeFileSync(`${prefix}.log`, out, 'utf8');
  fs.writeFileSync(`${prefix}.code`, String(code), 'utf8');
});
