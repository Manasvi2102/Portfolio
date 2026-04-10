const { spawnSync } = require('child_process');
const result = spawnSync('npx.cmd', ['vite', 'build', '--no-progress'], { encoding: 'utf-8' });
require('fs').writeFileSync('err.txt', String(result.stdout) + '\n\n' + String(result.stderr));
