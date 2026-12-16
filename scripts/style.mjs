// Couleurs et polices choisies dans l'admin (data/style.json), appliquées à toutes les pages.
export const THEMES = {
  'rouge-musee':  { mur: '#5c1a1f', fond: '#f7f5f2', texte: '#161414', bandeaux: '#161414' },
  'vert-galerie': { mur: '#1f3a32', fond: '#f6f1e7', texte: '#1f2a24', bandeaux: '#8a3b22' },
  'bleu-nuit':    { mur: '#1c2a44', fond: '#f5f4f0', texte: '#14161c', bandeaux: '#9c6b1e' },
  'prune':        { mur: '#3d2340', fond: '#f6f3f2', texte: '#181418', bandeaux: '#181418' },
  'ocre':         { mur: '#8f4527', fond: '#f7f2ea', texte: '#1d1712', bandeaux: '#2b2420' },
  'noir':         { mur: '#151515', fond: '#f4f4f2', texte: '#151515', bandeaux: '#5c1a1f' },
  'blanc':        { mur: '#e9e6e1', fond: '#ffffff', texte: '#111111', bandeaux: '#111111' },
};
export const FONTS = {
  'Bricolage Grotesque': ['opsz,wght@12..96,400..800', 'sans-serif'],
  'Inter': ['wght@400..800', 'sans-serif'],
  'DM Sans': ['opsz,wght@9..40,400..800', 'sans-serif'],
  'Space Grotesk': ['wght@400..700', 'sans-serif'],
  'Syne': ['wght@400..800', 'sans-serif'],
  'Archivo': ['wght@400..800', 'sans-serif'],
  'Montserrat': ['wght@400..800', 'sans-serif'],
  'Josefin Sans': ['wght@400..700', 'sans-serif'],
  'Playfair Display': ['wght@400..800', 'serif'],
  'Fraunces': ['opsz,wght@9..144,400..800', 'serif'],
  'Cormorant Garamond': ['wght@400..700', 'serif'],
  'Libre Baskerville': ['wght@400;700', 'serif'],
};
const hex = v => (/^#?[0-9a-f]{6}$/i.test((v || '').trim()) ? '#' + v.trim().replace('#', '').toLowerCase() : '');
const lum = h => { const c = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(x => x <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
const on = h => (lum(h) > .4 ? '#141212' : '#f6f3ee');

export function styleHead(s = {}) {
  const t = THEMES[s.theme] || THEMES['rouge-musee'];
  const c = k => hex(s[k]) || t[k];
  const mur = c('mur'), fond = c('fond'), texte = c('texte'), bandeaux = c('bandeaux');
  const btn = lum(mur) > .4 ? texte : mur;
  const ft = FONTS[s.police_titres] ? s.police_titres : 'Bricolage Grotesque';
  const fx = FONTS[s.police_texte] ? s.police_texte : 'Bricolage Grotesque';
  const fam = [...new Set([ft, fx])].map(f => `family=${f.replace(/ /g, '+')}:${FONTS[f][0]}`).join('&');
  const stack = f => `"${f}",${FONTS[f][1] === 'serif' ? 'Georgia,serif' : '"Helvetica Neue",Helvetica,Arial,sans-serif'}`;
  return {
    font: `<link href="https://fonts.googleapis.com/css2?${fam}&display=swap" rel="stylesheet">`,
    css: `<style id="reglages-style">:root{--green:${mur};--bg:${fond};--ink:${texte};--terra:${bandeaux};--cream:${on(mur)};--btn:${btn};--onbtn:${on(btn)};--onband:${on(bandeaux)};--f:${stack(fx)};--ft:${stack(ft)}}</style>`,
  };
}
