// Bundle Three.js locally, add Android, and lock the game to landscape.
const fs = require('fs');
const { execSync } = require('child_process');
const run = command => execSync(command, { stdio: 'inherit' });

if (!fs.existsSync('www/index.html') && fs.existsSync('www/ragyard-index (1).html')) {
  fs.copyFileSync('www/ragyard-index (1).html', 'www/index.html');
}

if (!fs.existsSync('www/index.html')) {
  throw new Error('Missing www/index.html. Add the Ragyard game file before building.');
}

fs.copyFileSync('node_modules/three/build/three.min.js', 'www/three.min.js');
const page = 'www/index.html';
const html = fs.readFileSync(page, 'utf8');
fs.writeFileSync(page, html.replace(/https:\/\/cdnjs[^"]*three\.min\.js/g, 'three.min.js'));

if (process.argv[2] === 'add' && !fs.existsSync('android')) {
  run('npx cap add android');
}
run('npx cap sync android');

const manifest = 'android/app/src/main/AndroidManifest.xml';
let xml = fs.readFileSync(manifest, 'utf8');
if (!xml.includes('screenOrientation')) {
  xml = xml.replace('<activity', '<activity\n            android:screenOrientation="sensorLandscape"');
}
fs.writeFileSync(manifest, xml);
console.log('Ragyard Android project prepared.');
