const fs = require('fs');
const path = require('path');

const required = [
  'docs/index.html',
  'docs/404.html',
  'docs/_expo',
];

const missing = required.filter((relativePath) => {
  return !fs.existsSync(path.join(process.cwd(), relativePath));
});

if (missing.length > 0) {
  console.error(`Missing export output: ${missing.join(', ')}`);
  process.exit(1);
}

console.log('Pre-push export check passed.');
