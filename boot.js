// Demo bundle: rebuilds the app from base64 parts (part00, part01, ...) on first start, then runs it.
// Readable source of the whole project is in crunchera-restaurant.zip.
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
if (!fs.existsSync(path.join(__dirname, 'app2', 'server.js'))) {
  const files = fs.readdirSync(__dirname).filter(f => /^part\d+$/.test(f)).sort();
  const b64 = files.map(f => fs.readFileSync(path.join(__dirname, f), 'utf8').trim()).join('');
  fs.writeFileSync(path.join(__dirname, 'app.tgz'), Buffer.from(b64, 'base64'));
  execSync('tar xzf app.tgz', { cwd: __dirname, stdio: 'inherit' });
}
require('./app2/server.js');
