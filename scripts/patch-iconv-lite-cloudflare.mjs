import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('node_modules');
let patched = 0;

function walk(directory) {
  if (!fs.existsSync(directory)) return;
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name === '.bin') continue;
    const target = path.join(directory, entry.name);
    if (entry.name === 'iconv-lite') {
      const packageFile = path.join(target, 'package.json');
      if (fs.existsSync(packageFile)) {
        const pkg = JSON.parse(fs.readFileSync(packageFile, 'utf8'));
        const browser = pkg.browser;
        if (browser && typeof browser === 'object' &&
            (browser['./lib/streams'] === false || browser['./lib/extend-node'] === false)) {
          delete pkg.browser;
          fs.writeFileSync(packageFile, JSON.stringify(pkg, null, 2) + '\n');
          patched++;
        }
      }
    }
    walk(target);
  }
}

walk(root);
console.log(patched
  ? \`Patched \${patched} iconv-lite package(s) for Cloudflare Workers Node.js streams compatibility.\`
  : 'No incompatible iconv-lite browser mappings found.');
