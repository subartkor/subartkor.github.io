// Prépare le site à publier dans _site : copie les fichiers et regroupe
// les fiches data/tableaux/*.json en un seul data/tableaux.json.
import fs from 'node:fs';
import path from 'node:path';

const out = '_site';
const skip = new Set(['.git', '.github', 'scripts', out, '.pages.yml', '.gitignore', 'MISE-EN-LIGNE.md']);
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
