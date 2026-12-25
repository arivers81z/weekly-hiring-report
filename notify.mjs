// Sends the list of updated pages to IndexNow, which Bing and other search engines read. A failure here is not a problem.
import fs from 'node:fs';
const { SITE_URL } = process.env; const base = SITE_URL.replace(/[/]*$/, '/'); const { indexNowKey: key } = JSON.parse(fs.readFileSync(new URL('config.json', import.meta.url), 'utf8')); const urlList = JSON.parse(fs.readFileSync('site/urls.json', 'utf8'));
for (let t = 0; t < 5; t++) { const r = await fetch(base + key + '.txt').catch(() => null); if (r?.ok && (await r.text()).trim() === key) break; await new Promise((ok) => setTimeout(ok, 15000)); }
const r = await fetch('https://api.indexnow.org/indexnow', { method: 'POST', headers: { 'content-type': 'application/json; charset=utf-8' }, body: JSON.stringify({ host: new URL(base).host, key, keyLocation: base + key + '.txt', urlList }) }).catch((e) => ({ status: e.name }));
console.log('IndexNow answered', r.status, 'for', urlList.length, 'pages');
