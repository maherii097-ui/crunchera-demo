// Rebuilds the app from base64 parts (part00, part01, ...) and updates (patch00, ...) on first start, then runs it.
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
function unpack(re, name) {
  const files = fs.readdirSync(__dirname).filter(f => re.test(f)).sort();
  if (!files.length) return;
  const b64 = files.map(f => fs.readFileSync(path.join(__dirname, f), 'utf8').trim()).join('');
  fs.writeFileSync(path.join(__dirname, name), Buffer.from(b64, 'base64'));
  execSync('tar xzf ' + name, { cwd: __dirname, stdio: 'inherit' });
}
if (!fs.existsSync(path.join(__dirname, 'app2', 'server.js'))) {
  unpack(/^part\d+$/, 'app.tgz');
  unpack(/^patch\d+$/, 'patch.tgz');
}
require('./app2/server.js');
