import { spawnSync } from 'child_process';
import { writeFileSync } from 'fs';
const result = spawnSync('npx.cmd', ['vite', 'build', '--no-progress'], { encoding: 'utf-8' });
writeFileSync('err.txt', String(result.stdout) + '\n\n' + String(result.stderr));
