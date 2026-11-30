// Run: node --test scripts/test-navigation-robots.cjs
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const read = (file) => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');

// Tras el rediseño (home en HomeExperience, cabecera nueva) se comprueba lo mismo:
// el enlace «Método» lleva al ancla que existe en la home, en escritorio y en móvil.
test('interior Method link targets the existing homepage methodology, also used by mobile navigation', () => {
  const header = read('src/components/sections/Header.tsx');
  assert.match(header, /home: "#metodologia", inner: "\/#metodologia"/);
  assert.doesNotMatch(header, /\/servicios#metodologia/);
  assert.equal((header.match(/hrefOf\(item, isHome\)/g) || []).length, 2);
  assert.match(read('src/app/page.tsx'), /<HomeExperience\s*\/>/);
  assert.match(read('src/components/experience/HomeExperience.tsx'), /id="metodologia"/);
});

test('robots allows rendering resources while retaining the API restriction, host and sitemap', () => {
  const compiled = ts.transpileModule(read('src/app/robots.ts'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS },
  }).outputText;
  const module = { exports: {} };
  new Function('exports', 'module', compiled)(module.exports, module);
  const robots = module.exports.default();
  assert.deepEqual(robots.rules, [{ userAgent: '*', allow: '/', disallow: ['/api/'] }]);
  assert.equal(robots.host, 'https://qubelia.es');
  assert.equal(robots.sitemap, 'https://qubelia.es/sitemap.xml');
  for (const resource of ['/_next/static/chunks/app.js', '/_next/static/css/app.css', '/_next/static/media/font.woff2', '/_next/image']) {
    assert.ok(!robots.rules[0].disallow.some((rule) => resource.startsWith(rule)), resource);
  }
});
