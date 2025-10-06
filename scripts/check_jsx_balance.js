const fs = require('fs');
const path = require('path');
const file = path.join(__dirname, '..', 'frontend-PMS', 'src', 'pages', 'ParkingAssignmentPage.js');
const src = fs.readFileSync(file, 'utf8');

function simpleBalance(tag) {
  const open = (src.match(new RegExp(`<${tag}(\\s|>)`, 'g')) || []).length;
  const close = (src.match(new RegExp(`</${tag}>`, 'g')) || []).length;
  return { open, close };
}

const divs = simpleBalance('div');
const spans = simpleBalance('span');
console.log('divs:', divs);
console.log('spans:', spans);

// Find approximate location of imbalance by scanning lines
const lines = src.split(/\r?\n/);
let depth = 0;
let maxDepth = 0;
let maxDepthLine = -1;
for (let i = 0; i < lines.length; i++) {
  const ln = lines[i];
  const opens = (ln.match(new RegExp('<div(\\\\s|>|$)','g')) || []).length;
  const closes = (ln.match(new RegExp('</div>','g')) || []).length;
  depth += opens - closes;
  if (depth > maxDepth) { maxDepth = depth; maxDepthLine = i+1; }
}
console.log('Final depth (positive means unclosed):', depth);
console.log('Max depth', maxDepth, 'at line', maxDepthLine);

if (maxDepthLine !== -1) {
  console.log('--- context around max depth line ---');
  const start = Math.max(0, maxDepthLine - 6 - 1);
  const end = Math.min(lines.length, maxDepthLine + 6);
  console.log(lines.slice(start, end).map((l, idx) => `${start + idx + 1}: ${l}`).join('\n'));
}
