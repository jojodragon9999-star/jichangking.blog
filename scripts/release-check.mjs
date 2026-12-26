import { execSync } from 'node:child_process';

const steps = [
  'npm run data:validate',
  'npm run test:tools',
  'npm run keywords:discover',
  'npm run content:audit',
  'npm run links:audit',
  'npm run seo:audit',
  'npm run privacy:audit',
];

for (const cmd of steps) {
  console.log(`\n>>> Running: ${cmd}`);
  execSync(cmd, { stdio: 'inherit' });
}

console.log('\nALL RELEASE CHECKS PASSED!');
