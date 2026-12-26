import { execSync } from 'node:child_process';

const mode = process.argv[2] || 'production';
const env = { ...process.env, SITE_MODE: mode === 'preview' ? 'preview' : 'production' };

console.log(`Building 机场King (jichangking.blog) in SITE_MODE=${env.SITE_MODE}...`);
execSync('npm run build', { stdio: 'inherit', env });
execSync('npm run search:index', { stdio: 'inherit', env });
console.log(`Build + Pagefind complete for mode=${env.SITE_MODE}`);
