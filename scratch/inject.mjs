// scratch/inject.mjs — 向 dist/about/index.html 注入一段测试文案，用于验证 audit-geo 规则。
// 用法：node scratch/inject.mjs "测试句子"
import fs from 'node:fs';

const f = 'dist/about/index.html';
let h = fs.readFileSync(f, 'utf8');
h = h.replace(/<p data-geo-test="1">[\s\S]*?<\/p>/g, '');
const sentence = process.argv[2] ?? '';
h = h.replace('</body>', `<p data-geo-test="1">${sentence}</p></body>`);
fs.writeFileSync(f, h);
console.log('injected:', sentence);
