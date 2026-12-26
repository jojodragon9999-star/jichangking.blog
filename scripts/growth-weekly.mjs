import { execSync } from 'node:child_process';

console.log('Running 机场King (jichangking.blog) weekly search growth pipeline...');
for (const cmd of [
  'npm run data:validate',
  'npm run keywords:discover',
  'npm run build:production',
  'npm run content:audit',
  'npm run links:audit',
  'npm run seo:audit',
  'npm run privacy:audit',
]) {
  execSync(cmd, { stdio: 'inherit' });
}
console.log('Weekly growth pipeline finished cleanly.');
