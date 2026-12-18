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
// Technique choisie dans la liste « Techniques » : le CMS enregistre le chemin du fichier, on le remplace par son nom.
for (const t of list) {
  const r = typeof t.technique === 'string' && t.technique.replace(/^\//, '');
  if (r && r.startsWith('data/techniques/') && r.endsWith('.json')) {
    try { t.technique = JSON.parse(fs.readFileSync(r, 'utf8')).nom || ''; } catch { t.technique = ''; }
  }
}
for (const t of list) if (typeof t.format === 'string') t.format = t.format.replace(/\s|cm/gi, '').replace(/[×X*]/g, 'x');
for (const d of ['data/techniques', 'data/formats']) fs.rmSync(path.join(out, d), { recursive: true, force: true });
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
      // Miniature pour les murs et les vignettes (la grande photo reste pour la fiche de l'œuvre).
      const mini = path.join(out, 'mini', 'images', f);
      fs.mkdirSync(path.dirname(mini), { recursive: true });
      let m = sharp(fs.readFileSync(file)).resize({ width: 640, height: 640, fit: 'inside', withoutEnlargement: true });
      m = ext === '.png' ? m.png({ compressionLevel: 9, palette: true }) : ext === '.webp' ? m.webp({ quality: 78 }) : m.jpeg({ quality: 78, mozjpeg: true });
      fs.writeFileSync(mini, await m.toBuffer());
      console.log(`${f} : ${Math.round(before / 1024)} Ko -> ${Math.round(Math.min(buf.length, before) / 1024)} Ko, miniature ${Math.round(fs.statSync(mini).size / 1024)} Ko`);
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
    if (rel && fs.existsSync(path.join(out, 'mini', rel))) o.mini = ver('mini/' + rel);
    if (Array.isArray(t.photos_toiles)) o.photos_toiles = t.photos_toiles.map(ver);
    return o;
  });
  fs.writeFileSync(tj, JSON.stringify(tabs));
  const { styleHead } = await import('./style.mjs');
  let st = {};
  try { st = JSON.parse(fs.readFileSync(path.join(out, 'data/style.json'), 'utf8')); } catch {}
  const head = styleHead(st);
  // Titre, description et aperçu de partage (WhatsApp, Facebook…) tirés des réglages.
  let site = {};
  try { site = JSON.parse(fs.readFileSync(path.join(out, 'data/site.json'), 'utf8')); } catch {}
  const at = s => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  const nom = site.nom || 'Galerie';
  const desc = site.description || `Peintures originales${site.artiste ? ' de ' + site.artiste : ''}, chacune unique.`;
  const [owner, repo] = (process.env.GITHUB_REPOSITORY || '').split('/');
  // Un dépôt nommé <compte>.github.io est servi à la racine (https://<compte>.github.io/).
  const host = owner ? `${owner.toLowerCase()}.github.io` : '';
  const base = owner && repo ? (repo.toLowerCase() === host ? `https://${host}/` : `https://${host}/${repo}/`) : '';
  const first = JSON.parse(fs.readFileSync(path.join(out, 'data/tableaux.json'), 'utf8')).find(t => t.image && !['vendu', 'reserve'].includes(t.statut));
  const og = `<meta property="og:type" content="website"><meta property="og:title" content="${at(nom + (site.artiste ? ' · ' + site.artiste : ''))}"><meta property="og:description" content="${at(desc)}">` +
    (base ? `<meta property="og:url" content="${base}">` : '') + (base && first ? `<meta property="og:image" content="${at(base + first.image)}">` : '');
  for (const f of fs.readdirSync(out).filter(f => f.endsWith('.html'))) {
    const p = path.join(out, f);
    fs.writeFileSync(p, fs.readFileSync(p, 'utf8')
      .replace(/<link href="https:\/\/fonts\.googleapis\.com\/css2[^>]*>/, head.font)
      .replace(/<title>([^<]*)Pièce Unique<\/title>/, (m, x) => `<title>${at(x + nom)}</title>`)
      .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${at(desc)}">`)
      .replace('</head>', head.css + '\n' + og + '\n</head>')
      .replace('assets/style.css"', `assets/style.css?v=${css}"`)
      .replace('assets/app.js"', `assets/app.js?v=${js}"`));
  }
}
