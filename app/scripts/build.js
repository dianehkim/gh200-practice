// "Builds" the app by writing a small text file to dist/.
const fs = require('fs');
const path = require('path');
const { version } = require('../package.json');

const dist = path.join(__dirname, '..', 'dist');
fs.mkdirSync(dist, { recursive: true });

const content = [
  `app: gh200-practice-app`,
  `version: ${version}`,
  `node: ${process.version}`,
  `commit: ${process.env.GITHUB_SHA || 'local'}`,
  `built: ${new Date().toISOString()}`,
].join('\n');

fs.writeFileSync(path.join(dist, 'app.txt'), content + '\n');
console.log('Wrote dist/app.txt');
