import { cpSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const standaloneDir = join(root, '.next', 'standalone');
const standaloneNextDir = join(standaloneDir, '.next');

if (!existsSync(standaloneDir)) {
  throw new Error('Missing .next/standalone. Run `next build` with `output: "standalone"` first.');
}

mkdirSync(standaloneNextDir, { recursive: true });

const copies = [
  [join(root, '.next', 'static'), join(standaloneNextDir, 'static')],
  [join(root, 'public'), join(standaloneDir, 'public')],
];

for (const [from, to] of copies) {
  if (existsSync(from)) {
    cpSync(from, to, { recursive: true, force: true });
  }
}
