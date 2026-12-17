// Prépare le site à publier dans _site : copie les fichiers et regroupe
// les fiches data/tableaux/*.json en un seul data/tableaux.json.
import fs from 'node:fs';
import path from 'node:path';

const out = '_site';
const skip = new Set(['.git', '.github', 'scripts', 'node_modules', out, '.pages.yml', '.gitignore', 'MISE-EN-LIGNE.md']);
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out);
for (const f of fs.readdirSync('.')) if (!skip.has(f)) fs.cpSync(f, path.join(out, f), { recursive: true });

const dir = 'data/tableaux';
const list = fs.readdirSync(dir).filter(f => f.endsWith('.json')).map(f => {
  try { return { ...JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')), id: f.replace(/\.json$/, '') }; }
  catch (e) { console.warn(`Fiche ignorée (illisible) : ${f}`); return null; }
}).filter(Boolean);
const ord = t => (t.ordre === '' || t.ordre == null) ? 9999 : Number(t.ordre);
list.sort((a, b) => ord(a) - ord(b) || String(a.titre).localeCompare(String(b.titre), 'fr'));
fs.rmSync(path.join(out, dir), { recursive: true, force: true });
fs.writeFileSync(path.join(out, 'data/tableaux.json'), JSON.stringify(list));
console.log(`${list.length} tableaux publiés`);

// Photos : réduites à 2000 px de large au plus, orientées correctement, compressées.
let sharp = null;
try { sharp = (await import('sharp')).default; } catch { console.warn('sharp absent : photos copiées sans réduction'); }
if (sharp) {
  const imgDir = path.join(out, 'images');
  const all = fs.existsSync(imgDir) ? fs.readdirSync(imgDir, { recursive: true }) : [];
  for (const f of all) {
    const ext = path.extname(f).toLowerCase();
    if (!['.jpg', '.jpeg', '.png', '.webp'].includes(ext)) continue;
    const file = path.join(imgDir, f);
    try {
      const before = fs.statSync(file).size;
      let img = sharp(fs.readFileSync(file)).rotate().resize({ width: 2000, height: 2000, fit: 'inside', withoutEnlargement: true });
      img = ext === '.png' ? img.png({ compressionLevel: 9, palette: true }) : ext === '.webp' ? img.webp({ quality: 82 }) : img.jpeg({ quality: 82, mozjpeg: true });
      const buf = await img.toBuffer();
      if (buf.length < before) fs.writeFileSync(file, buf);
      console.log(`${f} : ${Math.round(before / 1024)} Ko -> ${Math.round(Math.min(buf.length, before) / 1024)} Ko`);
    } catch (e) { console.warn(`Photo non réduite : ${f}`); }
  }
}

// Version des fichiers : le navigateur recharge le style et le script après chaque publication
{
  const { createHash } = await import('node:crypto');
  const v = f => createHash('md5').update(fs.readFileSync(path.join(out, f))).digest('hex').slice(0, 8);
  const css = v('assets/style.css'), js = v('assets/app.js');
  const tj = path.join(out, 'data/tableaux.json');
  const tabs = JSON.parse(fs.readFileSync(tj, 'utf8')).map(t => {
    const rel = (t.image || '').replace(/^\//, '');
    const ver = x => { const r = String(x || '').replace(/^\//, ''); return r && fs.existsSync(path.join(out, r)) ? `${r}?v=${v(r)}` : x; };
    const o = { ...t, image: rel ? ver(rel) : t.image };
    if (Array.isArray(t.photos_toiles)) o.photos_toiles = t.photos_toiles.map(ver);
    return o;
  });
  fs.writeFileSync(tj, JSON.stringify(tabs));
  const { styleHead } = await import('./style.mjs');
  let st = {};
  try { st = JSON.parse(fs.readFileSync(path.join(out, 'data/style.json'), 'utf8')); } catch {}
  const head = styleHead(st);
  for (const f of fs.readdirSync(out).filter(f => f.endsWith('.html'))) {
    const p = path.join(out, f);
    fs.writeFileSync(p, fs.readFileSync(p, 'utf8')
      .replace(/<link href="https:\/\/fonts\.googleapis\.com\/css2[^>]*>/, head.font)
      .replace('</head>', head.css + '\n</head>')
      .replace('assets/style.css"', `assets/style.css?v=${css}"`)
      .replace('assets/app.js"', `assets/app.js?v=${js}"`));
  }
}
