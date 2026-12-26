import fs from 'node:fs';
import path from 'node:path';

const DIST = path.join(process.cwd(), 'dist');

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (/\.(html|json|xml|txt|css|js)$/i.test(entry.name)) out.push(full);
  }
  return out;
}

const files = walk(DIST);
const forbidden = [
  { name: 'old_domain_leak', re: /jingangpromax\.cloud/i },
  { name: 'private_key_block', re: /BEGIN\s+(RSA\s+)?PRIVATE\s+KEY/i },
  { name: 'windows_user_path', re: /C:\\Users\\USER/i },
  { name: 'subscription_token_param', re: /subscribe\?token=[a-zA-Z0-9]{16,}/i },
];

const findings = [];
for (const file of files) {
  const txt = fs.readFileSync(file, 'utf8');
  for (const rule of forbidden) {
    if (rule.re.test(txt)) {
      findings.push(`${rule.name}: ${path.relative(DIST, file)}`);
    }
  }
}

if (findings.length > 0) {
  console.error('PRIVACY AUDIT FAILED:\n' + findings.join('\n'));
  process.exit(1);
}

console.log(`PRIVACY AUDIT PASS: Scanned ${files.length} built files in dist/. 0 leaks, 0 old domain remnants.`);
