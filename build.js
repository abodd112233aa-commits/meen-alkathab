// يبني مجلد dist للنشر. يقرأ القيمتين من متغيرات البيئة (أو من ملف .env محلياً).
const fs = require('fs');
const path = require('path');

if (fs.existsSync('.env'))
  for (const line of fs.readFileSync('.env', 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z_]+)\s*=\s*(.*?)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
const env = (...names) => (names.map(n => process.env[n]).find(Boolean) || '').trim();
const url = env('SUPABASE_URL', 'NEXT_PUBLIC_SUPABASE_URL').replace(/\/(rest\/v1\/?)?$/, '');
const key = env('SUPABASE_ANON_KEY', 'SUPABASE_PUBLISHABLE_KEY', 'NEXT_PUBLIC_SUPABASE_ANON_KEY', 'NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY');
const stop = message => { console.error('\n❌ ' + message + '\n'); process.exit(1); };
if (!url || !key) stop('ناقص متغير: أضف SUPABASE_URL و SUPABASE_ANON_KEY في Vercel ← Settings ← Environment Variables ثم Redeploy');
if (!/^https?:\/\//.test(url)) stop('SUPABASE_URL لازم يبدأ بـ https://');
let role = '';
try { role = JSON.parse(Buffer.from(key.split('.')[1], 'base64url')).role; } catch (e) {}
if (key.startsWith('sb_secret_') || role === 'service_role') stop('هذا مفتاح سري! استخدم مفتاح anon أو publishable فقط');

const out = 'dist';
fs.rmSync(out, { recursive: true, force: true });
for (const d of ['css', 'js', 'assets']) fs.cpSync(d, path.join(out, d), { recursive: true });
fs.copyFileSync('index.html', path.join(out, 'index.html'));
fs.mkdirSync(path.join(out, 'vendor'));
fs.copyFileSync(path.join(path.dirname(require.resolve('@supabase/supabase-js/package.json')), 'dist/umd/supabase.js'), path.join(out, 'vendor/supabase.js'));
fs.copyFileSync(require.resolve('qrcode-generator'), path.join(out, 'vendor/qrcode.js'));
const js = (name, value) => fs.writeFileSync(path.join(out, 'js', name), value);
js('config.js', `window.MK_CONFIG=${JSON.stringify({ supabaseUrl: url, supabaseKey: key })};\n`);
js('questions.js', `window.MK_QUESTIONS=${JSON.stringify(require('./data/load'))};\n`);
console.log('✅ جاهز في مجلد dist');
