// Copies the bundled fonts into app/fonts so the app works with no internet.
const fs = require('fs'), path = require('path');
const out = path.join(__dirname, '..', 'app', 'fonts');
fs.mkdirSync(out, { recursive: true });
const want = [
  ['instrument-sans', ['400', '600', '700']],
  ['sofia-sans-condensed', ['700', '800']],
  ['noto-nastaliq-urdu', ['400', '700']]
];
let css = '';
for (const [pkg, weights] of want) {
  const dir = path.join(__dirname, '..', 'node_modules', '@fontsource', pkg);
  for (const w of weights) {
    let c = fs.readFileSync(path.join(dir, w + '.css'), 'utf8');
    c = c.replace(/url\(\.\/files\/([^)]+)\)/g, (m, f) => {
      if (f.endsWith('.woff')) return m; // only ship woff2
      fs.copyFileSync(path.join(dir, 'files', f), path.join(out, f));
      return `url(./${f})`;
    }).replace(/,\s*url\(\.\/files\/[^)]+\.woff\) format\('woff'\)/g, '');
    css += c + '\n';
  }
}
fs.writeFileSync(path.join(out, 'fonts.css'), css);
console.log('fonts copied:', fs.readdirSync(out).length - 1, 'files');
