/**
 * Cloudflare（OpenNext）向けの命令。
 *
 *   node scripts/cf.mjs build     組み立てだけ
 *   node scripts/cf.mjs preview   組み立てて、手元の Workers で動かす（http://127.0.0.1:8790）
 *
 * 本番に出す命令は入れていない（docs/cloudflare-migration.md）。
 * 組み立てに使う公開用の値（NEXT_PUBLIC_...）と SITE_URL は .cf-build.env から読む。秘密の値は書かない。
 */
import { spawnSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';

const mode = process.argv[2] ?? 'build';
if (!['build', 'preview'].includes(mode)) {
  console.error(`知らない命令です: ${mode}`);
  process.exit(1);
}

// OpenNext は組み立てのときに、これらのファイルの値を Worker の中に組みこむ。秘密の値がまぎれこまないように止める
const leaky = readdirSync('.').filter((f) => /^\.env(\..*)?$/.test(f) && !f.endsWith('.example'));
if (leaky.length > 0) {
  console.error(`秘密の値がまぎれこむので止めます。このフォルダーの外へ移してください: ${leaky.join('、')}`);
  process.exit(1);
}

const env = { ...process.env, CF_BUILD: '1' };
if (existsSync('.cf-build.env')) {
  for (const line of readFileSync('.cf-build.env', 'utf8').split(/\r?\n/)) {
    const m = line.match(/^(NEXT_PUBLIC_[A-Z0-9_]+|SITE_URL)=(.*)$/);
    if (m) env[m[1]] = m[2].trim().replace(/^["']|["']$/g, '');
  }
}
if (!env.NEXT_PUBLIC_FIREBASE_PROJECT_ID) {
  console.error('.cf-build.env に NEXT_PUBLIC_FIREBASE_... がありません（.cf-build.env.example を見てください）');
  process.exit(1);
}
if (process.platform === 'win32') {
  const hook = new URL('./symlink-copy-win.mjs', import.meta.url).href;
  env.NODE_OPTIONS = [process.env.NODE_OPTIONS, `--import ${hook}`].filter(Boolean).join(' ');
}

function run(args) {
  const r = spawnSync('npx', args, { stdio: 'inherit', env, shell: process.platform === 'win32' });
  if (r.status !== 0) process.exit(r.status ?? 1);
}

run(['opennextjs-cloudflare', 'build']);
if (mode === 'preview') {
  run(['opennextjs-cloudflare', 'populateCache', 'local']);
  run(['wrangler', 'dev', '--local', '--port', '8790', '--ip', '127.0.0.1']);
}
