{
let S = {}, T = {}, L = {};
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const eur = n => new Intl.NumberFormat('fr-FR',{style:'currency',currency:'EUR',maximumFractionDigits:0}).format(n);
const eur2 = n => new Intl.NumberFormat('fr-FR',{style:'currency',currency:'EUR',minimumFractionDigits:Number.isInteger(+n)?0:2,maximumFractionDigits:2}).format(n);
const port = () => Math.max(0,Number(S.port)||0);
const portTxt = () => port()?eur2(port())+' par commande':'offerte';
const dims = t => t.format.split('x').map(Number);
const NOMS = {2:'Diptyque',3:'Triptyque',4:'Polyptyque'};
const nT = t => Math.min(4,Math.max(1,Math.round(Number(t.toiles)||1)));
// Disposition d'un ensemble en cm : position de chaque toile, taille totale accrochée.
function lay(t){
  const [a,b]=dims(t),n=nT(t),g=n>1?(t.espace===''||t.espace==null||isNaN(Number(t.espace))?5:Math.max(0,Number(t.espace))):0;
  let c=n,r=1;if(t.disposition==='colonne'){c=1;r=n}else if(t.disposition==='carre'&&n===4){c=2;r=2}
  const p=[];for(let i=0;i<n;i++)p.push({x:(i%c)*(a+g),y:Math.floor(i/c)*(b+g),w:a,h:b});
  return {n,a,b,g,W:c*a+(c-1)*g,H:r*b+(r-1)*g,p};
}
const edims = t => {const l=lay(t);return [l.W,l.H]};
const fmt = t => {const n=nT(t),f=t.format.replace('x',' × ')+' cm';return n>1?`${NOMS[n]}, ${n} toiles de ${f}`:f};
const ftot = t => {const l=lay(t);return `${l.W} × ${l.H} cm`};
const tech = t => (t.technique && !/\.json$/.test(t.technique) ? t.technique : '') || 'Acrylique fluide sur toile';
const FOND = { noir: 'fond noir', blanc: 'fond blanc', colore: 'fond coloré' };
const sold = t => t.statut === 'vendu';
const resa = t => t.statut === 'reserve';
const off = t => sold(t) || resa(t);
const dotH = t => `<span class="dot${resa(t)?' r':''}" aria-hidden="true"></span>`;
const page = document.body.dataset.page;

/* ---------- œuvres d'exemple : rendu pictural, remplacé par les photos ---------- */
const PAL=[["#e7dfd0","#c9b79a","#8c6f52","#2f2a26","#b4532f"],["#d9d4c7","#9aa89a","#4f6152","#1f2622","#c7a55a"],["#e9e3da","#d6a07c","#9b4a32","#3b2b26","#e8c9a8"],["#c9cfd2","#7d8f9b","#2e3f4c","#e6e1d6","#a8563d"],["#ece6dc","#2d3a55","#7e8aa3","#c0a47a","#1b1b1d"],["#d8cfc6","#b98d86","#6e4a4f","#efe2d6","#40393b"]];
function rnd(seed){let h=1779033703;for(const c of seed)h=Math.imul(h^c.charCodeAt(0),3432918353),h=h<<13|h>>>19;return()=>{h=Math.imul(h^h>>>16,2246822507);h=Math.imul(h^h>>>13,3266489909);return((h^=h>>>16)>>>0)/4294967296}}
let uid=0;
function artInner(t,w,h){
  if(t.image) return `<image href="${esc(t.mini||t.image)}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice"/>`;
  const r=rnd(t.id+t.titre),p=PAL[Math.floor(r()*PAL.length)],k=Math.floor(r()*4),u=++uid,sd=Math.floor(r()*99);
  const pick=()=>p[1+Math.floor(r()*4)];
  let s=`<defs><filter id="d${u}" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="${(.9/w).toFixed(4)} ${(2.2/h).toFixed(4)}" numOctaves="4" seed="${sd}"/><feDisplacementMap in="SourceGraphic" scale="${w*.05}"/></filter>
<filter id="g${u}"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="3" seed="${sd}"/><feColorMatrix type="saturate" values="0"/></filter></defs>
<rect width="${w}" height="${h}" fill="${p[0]}"/><g filter="url(#d${u})">`;
  if(k===0){let y=h*.06;for(let i=0;i<3;i++){const hh=h*(.22+r()*.12);s+=`<rect x="${w*.07}" y="${y}" width="${w*.86}" height="${hh}" fill="${pick()}" opacity="${.82+r()*.18}"/>`;y+=hh+h*.04}}
  else if(k===1){for(let i=0;i<5;i++){const y=h*(.25+i*.16);s+=`<path d="M-20 ${y} C ${w*.3} ${y-h*(.06+r()*.16)}, ${w*.65} ${y+h*.12*r()}, ${w+20} ${y-h*.08*r()} V ${h+20} H -20Z" fill="${p[1+i%4]}" opacity="${.85+r()*.15}"/>`}}
  else if(k===2){for(let i=0;i<9;i++){const x=r()*w,y=r()*h;s+=`<path d="M${x} ${y} c ${w*(r()-.5)*.5} ${h*(r()-.5)*.5} ${w*(r()-.5)*.7} ${h*(r()-.5)*.7} ${w*(r()-.5)*.9} ${h*(r()-.5)*.9}" stroke="${pick()}" stroke-width="${w*(.04+r()*.1)}" stroke-linecap="round" fill="none" opacity=".9"/>`}}
  else{for(let i=0;i<6;i++)s+=`<rect x="${r()*w*.7}" y="${r()*h*.7}" width="${w*(.15+r()*.45)}" height="${h*(.12+r()*.4)}" fill="${pick()}" opacity="${.75+r()*.25}"/>`}
  s+='</g>';
  for(let i=0;i<70;i++){const y=r()*h,x=r()*w,l=w*(.08+r()*.3);s+=`<path d="M${x} ${y} l ${l} ${(r()-.5)*h*.03}" stroke="${r()>.5?'#fff':'#000'}" stroke-width="${1+r()*3}" opacity="${.03+r()*.05}" stroke-linecap="round"/>`}
  return s+`<rect width="${w}" height="${h}" filter="url(#g${u})" opacity=".14" style="mix-blend-mode:multiply"/>`;
}
// Un ensemble : chaque toile avec son ombre, le mur visible entre elles.
function ensInner(t,l,w,h){
  const k=w/l.W,u=++uid,ph=t.photos_toiles||[];
  let s=`<defs><filter id="s${u}" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="${(w*.012).toFixed(2)}"/></filter></defs>`;
  l.p.forEach((q,i)=>{
    const x=q.x*k,y=q.y*k,pw=q.w*k,hh=q.h*k;
    s+=`<rect x="${x+pw*.02}" y="${y+hh*.05}" width="${pw}" height="${hh}" fill="#000" opacity=".3" filter="url(#s${u})"/>`;
    const inner=ph[i]?`<svg x="${x}" y="${y}" width="${pw}" height="${hh}" viewBox="0 0 ${pw} ${hh}"><image href="${esc(ph[i])}" width="${pw}" height="${hh}" preserveAspectRatio="xMidYMid slice"/></svg>`
      :t.image?`<svg x="${x}" y="${y}" width="${pw}" height="${hh}" viewBox="${x} ${y} ${pw} ${hh}"><image href="${esc(t.image)}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice"/></svg>`
      :`<svg x="${x}" y="${y}" width="${pw}" height="${hh}" viewBox="0 0 ${pw} ${hh}">${artInner({...t,image:'',id:t.id+'-'+i},pw,hh)}</svg>`;
    s+=inner;
  });
  return s;
}
const body = (t,w) => {const l=lay(t),h=Math.round(w*l.H/l.W);return {h,inner:l.n>1?ensInner(t,l,w,h):artInner(t,w,h)}};
const art = t => {const w=400,{h,inner}=body(t,w);return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(t.titre)}">${inner}</svg>`};
const hang = (t,wPct) => {const [a,b]=edims(t);return `<div class="hang${nT(t)>1?' ens':''}" style="width:${wPct}%;aspect-ratio:${a}/${b}">${art(t)}</div>`};

/* ---------- vue à l'échelle, façon plan (2 px = 1 cm) ---------- */
function scaleView(t){
  const [a,b]=edims(t),k=2,F=520,W=a*k,H=b*k,cx=560,cy=F-145*k,x=cx-W/2,y=cy-H/2,px=180,y0=F-340;
  return `<svg viewBox="0 0 1000 560" role="img" aria-label="${esc(t.titre)}, ${esc(nT(t)>1?ftot(t):fmt(t))}, à l'échelle à côté d'une personne de 1,70 m et d'un canapé de 2,10 m" style="width:100%;height:100%">
<g fill="none" stroke="currentColor" stroke-width="1.2" opacity=".55">
<path d="M40 ${F}H960"/>
<path d="M350 ${F}v-8M770 ${F}v-8"/><rect x="345" y="${F-170}" width="430" height="150" rx="6"/><path d="M345 ${F-90}H775M380 ${F-90}v-80M740 ${F-90}v-80"/>
</g>
<path fill="currentColor" opacity=".16" d="M${px-40} ${y0+60}Q${px-48} ${y0+64} ${px-50} ${y0+84}L${px-52} ${y0+182}L${px-42} ${y0+184}L${px-38} ${y0+96}L${px-32} ${y0+178}L${px-26} ${F}L${px-8} ${F}L${px-2} ${y0+204}L${px+2} ${y0+204}L${px+8} ${F}L${px+26} ${F}L${px+32} ${y0+178}L${px+38} ${y0+96}L${px+42} ${y0+184}L${px+52} ${y0+182}L${px+50} ${y0+84}Q${px+48} ${y0+64} ${px+40} ${y0+60}Z"/>
<circle cx="${px}" cy="${y0+22}" r="20" fill="currentColor" opacity=".16"/>
${nT(t)>1?'':`<rect x="${x+3}" y="${y+5}" width="${W}" height="${H}" fill="#000" opacity=".12"/>`}
<svg x="${x}" y="${y}" width="${W}" height="${H}" viewBox="0 0 400 ${body(t,400).h}" preserveAspectRatio="none">${body(t,400).inner}</svg>
<g fill="currentColor" font-size="15" font-family="inherit" opacity=".75">
<text x="${px}" y="${F+28}" text-anchor="middle">1,70 m</text>
<text x="560" y="${F+28}" text-anchor="middle">canapé 2,10 m</text>
<text x="${cx}" y="${y-14}" text-anchor="middle">${esc(nT(t)>1?ftot(t):fmt(t))}</text>
</g></svg>`;
}

/* ---------- plusieurs toiles accrochées ensemble au-dessus du canapé, à l'échelle ---------- */
function groupView(list,cur){
  // Montage serré : les toiles à l'échelle les unes des autres, 8 cm d'écart, sur une ou plusieurs rangées.
  const k=4,G=8,MAX=innerWidth<720?100:240,rows=[];let row=[],rw=0;
  list.forEach(t=>{const [a]=edims(t);if(row.length&&rw+G+a>MAX){rows.push(row);row=[];rw=0}rw+=(row.length?G:0)+a;row.push(t)});if(row.length)rows.push(row);
  const rw2=rows.map(r=>r.reduce((s,t)=>s+edims(t)[0],0)+G*(r.length-1)),rh=rows.map(r=>Math.max(...r.map(t=>edims(t)[1])));
  const VW=Math.max(...rw2)*k+2*G*k,VH=(rh.reduce((s,h)=>s+h,0)+G*(rows.length+1))*k,out=[];let y=G*k;
  rows.forEach((r,i)=>{let x=(VW-rw2[i]*k)/2;
    r.forEach(t=>{const [a,b]=edims(t),W=a*k,H=b*k,yy=y+(rh[i]*k-H)/2;
      out.push(`<a href="tableau.html#${esc(t.id)}"><title>${esc(t.titre)}, ${esc(nT(t)>1?ftot(t):fmt(t))}</title>${nT(t)>1?'':`<rect x="${x+4}" y="${yy+7}" width="${W}" height="${H}" fill="#000" opacity=".16"/>`}<svg x="${x}" y="${yy}" width="${W}" height="${H}" viewBox="0 0 400 ${body(t,400).h}" preserveAspectRatio="none">${body(t,400).inner}</svg>${t.id===cur?`<rect x="${x-6}" y="${yy-6}" width="${W+12}" height="${H+12}" fill="none" stroke="currentColor" stroke-width="2" opacity=".7"/>`:''}</a>`);
      x+=W+G*k});y+=rh[i]*k+G*k});
  return `<svg viewBox="0 0 ${VW} ${VH}" role="img" aria-label="${esc(list.map(t=>t.titre).join(', '))}, accrochées ensemble à l'échelle" style="width:100%;height:auto;display:block;max-height:70vh">${out.join('')}</svg>`;
}
const grpW = list => {const W=list.reduce((s,t)=>s+edims(t)[0],0)+8*(list.length-1);return W>=100?(W/100).toFixed(2).replace('.',',')+' m':W+' cm'};
const series = all => [...new Set(all.map(t=>String(t.serie||'').trim()).filter(Boolean))];
const grpBox = (list,cur,cap) => `<figure class="grp"><div class="wall">${groupView(list,cur)}</div><figcaption class="mute s">${esc(cap)}</figcaption></figure>`;

const fill=v=>String(v??'').replace(/\{(\w+)\}/g,(m,k)=>({ville:S.ville||'',jours:S.essaiJours,livraison:S.livraison,port:portTxt(),delai:S.delaiEnvoi,artiste:S.artiste||"l'atelier",nom:S.nom}[k]??m));
const paras=v=>fill(v).split(/\n\s*\n/).map(x=>x.trim()).filter(Boolean).map(x=>`<p>${esc(x).replace(/\n/g,'<br>')}</p>`).join('');
const inline=v=>esc(fill(v)).replace(/\n/g,'<br>');
function go(all){
document.title=document.title.replace('Pièce Unique',S.nom||'');
S.whatsapp=String(S.whatsapp||'').replace(/\D/g,'');S.paypal=String(S.paypal||'').replace(/^.*paypal\.me\//i,'').replace(/^@/,'').replace(/\/.*$/,'').trim();S.instagram=String(S.instagram||'').replace(/^@/,'').trim();
// Tant qu'aucun lien PayPal ni Stripe n'est réglé, on ne promet pas de paiement en ligne.
const payOn=!!(S.paypal||all.some(t=>t.paiement));
if(!payOn){const r=T.paiement_reservation||"Réservez l'œuvre en un message : l'atelier vous répond en personne pour le paiement et l'envoi.";T.cadeau_2=r;T.bloc_paiement=r;T.infos_paiement=T.infos_paiement_reservation||r}
// Formats : seulement ceux qui ont au moins une toile.
const surf=f=>f.split('x').reduce((a,b)=>a*(Number(b)||0),1);
const FMT=[...new Set(all.map(t=>t.format))].filter(f=>/^\d+(\.\d+)?x\d+(\.\d+)?$/.test(f)).sort((a,b)=>surf(a)-surf(b));
/* ---------- en-tête, pied ---------- */
const nav=[['galerie.html','Œuvres','galerie'],['index.html#atelier',"L'atelier",'atelier'],['infos.html','Informations','infos'],['infos.html#contact','Contact','contact']];
const contacts=[S.email&&['E-mail',`<a class="u" href="mailto:${esc(S.email)}">${esc(S.email)}</a>`],S.whatsapp&&['WhatsApp',`<a class="u" href="https://wa.me/${esc(S.whatsapp)}" target="_blank" rel="noopener">+${esc(S.whatsapp)}</a>`],S.instagram&&['Instagram',`<a class="u" href="https://instagram.com/${esc(S.instagram)}" target="_blank" rel="noopener">@${esc(S.instagram)}</a>`]].filter(Boolean);
function bar(){
  if(!S.noelLimite)return'';
  const [Y,M,D]=S.noelLimite.split('-').map(Number),lim=new Date(Y,M-1,D),n=new Date(),today=new Date(n.getFullYear(),n.getMonth(),n.getDate());
  if(today>lim)return'';
  return `<div class="note-bar"><span>Livraison avant Noël pour toute commande passée jusqu'au ${new Intl.DateTimeFormat('fr-FR',{weekday:'long',day:'numeric',month:'long'}).format(lim)}.</span><a href="infos.html#livraison">Détails</a></div>`;
}
$('#top').outerHTML=`${bar()}<header class="top"><div class="in">
<a class="logo" href="index.html">${esc(S.nom)}</a>
<nav class="nav" id="nav" aria-label="Navigation principale">${nav.map(([h,l,k])=>`<a href="${h}"${k===page?' aria-current="page"':''}>${l}</a>`).join('')}</nav>
<button class="burger" id="burger" aria-expanded="false" aria-controls="nav">Menu</button></div></header>`;
$('#foot').outerHTML=`<footer class="foot pad">
<div><b>${esc(S.nom)}</b><p>${T.signature?inline(T.signature)+'<br>':''}${S.artiste?esc(S.artiste):''}${S.artiste&&S.ville?', ':''}${S.ville?esc(S.ville):''}<br>© ${new Date().getFullYear()}</p></div>
<div><b>Œuvres</b><ul><li><a href="galerie.html">Toutes</a></li>${FMT.map(f=>`<li><a href="galerie.html#${esc(f)}">${esc(f.replace('x',' × '))} cm</a></li>`).join('')}</ul></div>
<div><b>Informations</b><ul><li><a href="infos.html#livraison">Livraison</a></li><li><a href="infos.html#retours">Retours</a></li><li><a href="infos.html#paiement">Paiement</a></li><li><a href="legal.html">Mentions légales</a></li><li><a href="legal.html#cgv">CGV</a></li></ul></div>
<div><b>Contact</b><ul>${contacts.length?contacts.map(([k,v])=>`<li>${v}</li>`).join(''):'<li><a href="infos.html#contact">Écrire à l\'atelier</a></li>'}</ul></div>
</footer>`;
$('#burger').addEventListener('click',e=>{const o=$('#nav').classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',o);e.currentTarget.textContent=o?'Fermer':'Menu'});

/* ---------- vignette d'œuvre ---------- */
// Sur la grille, l'œuvre remplit la carte (l'échelle se voit sur le mur de l'accueil et la vue « À l'échelle »).
const cardW=t=>{const l=lay(t);return l.H>l.W?82*l.W/l.H:82};
const work=t=>`<a class="work" href="tableau.html#${esc(t.id)}"><div class="wall">${hang(t,cardW(t))}</div>
<div class="lab"><b>${esc(t.titre)}</b>${t.annee?', '+esc(t.annee):''}<br><span class="mute">${esc(tech(t))}, ${esc(fmt(t))}</span>
<div class="p">${off(t)?dotH(t)+(sold(t)?'Vendu':'Réservé'):eur(t.prix)}</div></div></a>`;
const ex=()=>S.exemples?'<p class="ex">Œuvres d\'exemple, en attendant les photographies des tableaux.</p>':'';

/* ---------- pages ---------- */
const render={
 accueil(all){
  // Le mur : une sélection de 8 toiles disponibles, à l'échelle, rangées en lignes centrées (accrochage salon).
  // Julien coche « Sur le mur de l'accueil » ; sans case cochée, les 8 premières disponibles.
  const box=$('#mur'),MAX=8,dispo=all.filter(t=>!off(t));
  const choix=[...dispo.filter(t=>t.accueil),...dispo.filter(t=>!t.accueil)].slice(0,MAX);
  const g={};choix.forEach(t=>(g[t.format]=g[t.format]||[]).push(t));
  const keys=['30x30','60x40','15x15','20x20'].filter(k=>g[k]).concat(Object.keys(g).filter(k=>!['30x30','60x40','15x15','20x20'].includes(k)));
  const mix=[];while(keys.some(k=>g[k].length))keys.forEach(k=>{if(g[k].length)mix.push(g[k].shift())});
  // Largeur du mur : environ 4 toiles par ligne (largeur médiane), toujours à l'échelle entre elles.
  const small=innerWidth<720,G=small?8:11,ws=mix.map(t=>edims(t)[0]).sort((a,b)=>a-b),med=ws[ws.length>>1]||30,W=Math.max(ws[ws.length-1]||0,4*med+3*G+1),rows=[];
  let row=[],rw=0;
  mix.forEach(t=>{const [a]=edims(t);if(row.length&&rw+G+a>W){rows.push(row);row=[];rw=0}rw+=(row.length?G:0)+a;row.push(t)});
  if(row.length)rows.push(row);
  const items=[];let y=0;
  rows.forEach(r=>{const rh=Math.max(...r.map(t=>edims(t)[1])),tw=r.reduce((s,t)=>s+edims(t)[0],0)+G*(r.length-1);let x=(W-tw)/2;
    r.forEach(t=>{const [a,b]=edims(t);items.push({t,x,y:y+(rh-b)/2,a,b});x+=a+G});y+=rh+G*1.6});
  const H=Math.max(1,y-G*1.6);
  box.style.aspectRatio=`${W} / ${H}`;
  box.innerHTML=items.map(({t,x,y,a,b})=>`<a class="m" href="tableau.html#${esc(t.id)}" style="left:${x/W*100}%;top:${y/H*100}%;width:${a/W*100}%" aria-label="${esc(t.titre)}, ${esc(fmt(t))}, ${sold(t)?'vendu':resa(t)?'réservé':eur(t.prix)}"><span class="hang${nT(t)>1?' ens':''}" style="aspect-ratio:${a}/${b}">${art(t)}</span>${off(t)?dotH(t):''}<span class="cap" aria-hidden="true">${esc(t.titre)} · ${sold(t)?'vendu':resa(t)?'réservé':eur(t.prix)}</span></a>`).join('');
  // Par taille : une toile de chaque format au-dessus d'un canapé de 2,10 m.
  const sc=300/210;
  $('#tailles').innerHTML=FMT.map(f=>{
    const l=all.filter(t=>t.format===f&&!off(t)),ex1=l.find(t=>nT(t)===1)||all.find(t=>t.format===f&&nT(t)===1)||{...(l[0]||all.find(t=>t.format===f)),image:'',toiles:1},[a,b]=f.split('x').map(Number),w=a*sc,h=b*sc,up=Math.max(0,h-88),vx=Math.max(0,w-350)/2;
    return `<a class="taille" href="galerie.html#${f}"><svg viewBox="${-vx} ${-up} ${360+2*vx} ${200+up}" role="img" aria-label="Toile de ${a} × ${b} cm au-dessus d'un canapé de 2,10 m">
<rect x="${180-w/2+1}" y="${94-h}" width="${w}" height="${h}" fill="#000" opacity=".15"/>
<svg x="${180-w/2}" y="${92-h}" width="${w}" height="${h}" viewBox="0 0 ${a*10} ${b*10}" preserveAspectRatio="none">${artInner(ex1,a*10,b*10)}</svg>
<rect x="30" y="110" width="300" height="26" rx="7" fill="#c9bba2"/><rect x="30" y="128" width="300" height="46" rx="7" fill="#b7a88f"/>
<line x1="0" y1="180" x2="360" y2="180" stroke="#9c8f78" stroke-width="2"/></svg>
<span class="tl"><b>${a} × ${b} cm</b><span class="mute">${l.length?'dès '+eur(Math.min(...l.map(t=>t.prix))):'tout est vendu'}</span></span>
<span class="u">${l.length} œuvre${l.length>1?'s':''} disponible${l.length>1?'s':''}</span></a>`}).join('');
  const plus=$('#mur-plus');if(plus)plus.innerHTML=all.length>choix.length?`<a class="u" href="galerie.html">Voir les ${all.length} œuvres</a>`:'';
  $('#ex').innerHTML=ex();
 },
 galerie(all){
  let F=decodeURIComponent(location.hash.slice(1))||'tous',sort='ordre',dispo=false;const hasEns=all.some(t=>nT(t)>1),SR=series(all);
  const fl=$('#fl');
  const draw=()=>{
   const isS=F.startsWith('serie-'),sn=isS?F.slice(6):'';
   let l=all.filter(t=>(F==='tous'||(isS?String(t.serie||'').trim()===sn:F==='ensembles'?nT(t)>1:t.format===F))&&(!dispo||!off(t)));
   l=[...l].sort(sort==='asc'?(a,b)=>a.prix-b.prix:sort==='desc'?(a,b)=>b.prix-a.prix:sort==='recent'?(a,b)=>(b.annee||0)-(a.annee||0):()=>0);
   fl.innerHTML=['tous',...(FMT.length>1?FMT:[]),...(hasEns?['ensembles']:[]),...SR.map(x=>'serie-'+x)].map(f=>`<button type="button" data-f="${esc(f)}" aria-pressed="${f===F}">${f==='tous'?'Tout':f==='ensembles'?'Ensembles':f.startsWith('serie-')?'Série '+esc(f.slice(6)):f.replace('x',' × ')}</button>`).join('')+
    `<button type="button" id="dispo" aria-pressed="${dispo}">Disponibles</button>
<label class="mute" for="sort" style="margin-left:auto">Trier</label><select id="sort"><option value="ordre">Sélection</option><option value="recent">Plus récentes</option><option value="asc">Prix croissant</option><option value="desc">Prix décroissant</option></select>`;
   $('#sort').value=sort;
   $('#n').textContent=`${l.length} œuvre${l.length>1?'s':''}`;
   const sm=$('#serie-mur');if(sm){const ok=isS&&l.length>1;sm.hidden=!ok;sm.innerHTML=ok?grpBox(l,'',`La série ${sn} sur un même mur, à l'échelle : ${grpW(l)} de large en une rangée. Touchez une toile pour la voir.`):''}
   $('#all').innerHTML=l.map(work).join('')||'<p class="mute">Aucune œuvre dans cette sélection.</p>';
  };
  fl.addEventListener('click',e=>{const f=e.target.closest('[data-f]');if(f){F=f.dataset.f;history.replaceState(null,'',F==='tous'?location.pathname:'#'+encodeURIComponent(F));draw()}if(e.target.id==='dispo'){dispo=!dispo;draw()}});
  fl.addEventListener('change',e=>{if(e.target.id==='sort'){sort=e.target.value;draw()}});
  addEventListener('hashchange',()=>{F=decodeURIComponent(location.hash.slice(1))||'tous';draw()});
  draw();$('#ex').innerHTML=ex();
 },
 tableau(all){
  const show=()=>{
   const t=all.find(x=>x.id===location.hash.slice(1))||all[0];if(!t)return;
   const [a,b]=edims(t),n=nT(t),ph=(t.photos_toiles||[]).filter(Boolean);
   const ref=v=>String(v||'').split('/').pop().replace(/\.json$/,'');
   const va=new Set((t.va_avec||[]).map(ref));all.forEach(x=>{if((x.va_avec||[]).map(ref).includes(t.id))va.add(x.id)});va.delete(t.id);
   const vaL=all.filter(x=>va.has(x.id)),vaD=vaL.filter(x=>!off(x));
   const pp=n>1&&Number(t.prix_piece)>0?Number(t.prix_piece):0,pv=new Set((t.pieces_vendues||[]).map(Number)),libres=[...Array(n)].map((_,i)=>i+1).filter(i=>!pv.has(i)),whole=!pv.size;
   document.title=`${t.titre}, ${S.nom}`;
   $('#p').innerHTML=`<div><div class="wall" id="stage"></div>
<div class="views" role="group" aria-label="Affichage"><button type="button" id="v1" aria-pressed="true">${n>1?'Ensemble':'Œuvre'}</button>${ph.map((x,i)=>`<button type="button" class="vt" data-i="${i}" aria-pressed="false">Toile ${i+1}</button>`).join('')}<button type="button" id="v2" aria-pressed="false">À l'échelle</button></div>${ex()}</div>
<div class="side">
<a class="mute s" href="galerie.html">← Œuvres</a>
<div><h1>${esc(t.titre)}</h1><p class="meta mute" style="margin-top:10px">${t.annee?esc(t.annee)+'<br>':''}${esc(tech(t))}${FOND[t.fond]?`, ${FOND[t.fond]}`:''}<br>${esc(fmt(t))}${n>1?`<br>Ensemble accroché : ${esc(ftot(t))}${lay(t).g?`, ${lay(t).g} cm entre les toiles`:''}`:''}</p></div>
${t.texte?`<p>${esc(t.texte)}</p>`:''}${n>1?`<p class="mute s">${pp?`Les ${n} toiles se vendent ensemble ou à la pièce.`:`Les ${n} toiles sont vendues ensemble.`}</p>`:''}${vaL.length?`<p class="s"><a class="u" href="#va-sec">Va avec ${vaL.length>1?vaL.length+' autres toiles':'une autre toile'}</a></p>`:''}
${off(t)?`<p class="price">${dotH(t)}${sold(t)?'Vendu':'Réservé'}</p><p class="mute">${sold(t)?'Cette œuvre a rejoint une collection privée.':'Cette œuvre est réservée. Si la vente ne se fait pas, elle redeviendra disponible.'} <a class="u" href="infos.html#contact">Écrire à l'atelier</a></p>`:
`${pp&&libres.length?`<fieldset class="opt"><legend>Comment l'acheter ?</legend>
<label><input type="radio" name="mode" value="tout" ${whole?'checked':'disabled'}><span>Les ${n} toiles ensemble${whole?'':' (plus complet)'}</span><b>${eur(t.prix)}</b></label>
<label><input type="radio" name="mode" value="piece" ${whole?'':'checked'}><span>Une seule toile <select id="piece" aria-label="Quelle toile">${libres.map(i=>`<option value="${i}">Toile ${i}</option>`).join('')}</select></span><b>${eur(pp)}</b></label></fieldset>`:''}
${vaD.length?`<fieldset class="opt"><legend>Ajouter les toiles qui vont avec</legend>${vaD.map(x=>`<label><input type="checkbox" data-x="${esc(x.id)}"><span>${esc(x.titre)} <i class="mute">${esc(fmt(x))}</i></span><b>+ ${eur(x.prix)}</b></label>`).join('')}</fieldset>`:''}
<div id="buy"></div>
<div class="msg" id="box"><label for="msg" class="mute s">Votre message</label><textarea id="msg"></textarea>
<div class="row2">${S.whatsapp?'<a class="btn" id="wa" target="_blank" rel="noopener">WhatsApp</a>':''}<button class="btn ghost" type="button" id="copy">Copier</button>${S.email?'<a class="btn ghost" id="mail">E-mail</a>':''}</div>
${contacts.length?'':`<p class="mute s">Envoyez-le à l'atelier par SMS ou WhatsApp.</p>`}</div>`}
<dl class="spec"><dt>Livraison</dt><dd>${esc(S.livraison)}, ${esc(portTxt())}, ${esc(S.delaiEnvoi)}</dd><dt>Retour</dt><dd>${S.essaiJours} jours pour changer d'avis</dd><dt>Original</dt><dd>Pièce unique, impossible à reproduire</dd><dt>Présentation</dt><dd>${n>1?`${n} toiles sur châssis, prêtes à accrocher`:'Sur châssis, prête à accrocher'}</dd><dt>Référence</dt><dd>${esc(t.id.toUpperCase())}</dd></dl>
${T.fiche_technique?`<div class="tech"><b>La technique</b>${paras(T.fiche_technique)}</div>`:''}
<button type="button" class="btn ghost" id="share">Partager cette œuvre</button>
</div>`;
   const st=$('#stage'),wp=n>1?86:70,v=(m,i)=>{st.innerHTML=m===2?`<div style="width:100%;height:100%;padding:4%;color:inherit">${scaleView(t)}</div>`:m===3?hang({...t,toiles:1,image:ph[i],mini:''},70):hang({...t,mini:''},a>=b?wp:wp*a/b);$('#v1').setAttribute('aria-pressed',m===1);$('#v2').setAttribute('aria-pressed',m===2);document.querySelectorAll('.vt').forEach(b=>b.setAttribute('aria-pressed',m===3&&+b.dataset.i===i))};
   v(1);$('#v1').onclick=()=>v(1);$('#v2').onclick=()=>v(2);document.querySelectorAll('.vt').forEach(b=>b.onclick=()=>v(3,+b.dataset.i));
   // Achat : l'œuvre seule, une toile d'un ensemble, et/ou les toiles qui vont avec.
   const buy=$('#buy');
   const render=()=>{if(!buy)return;
    const md=(document.querySelector('[name=mode]:checked')||{}).value||'tout',pc=$('#piece')?$('#piece').value:'';
    const items=[md==='piece'&&pp?{lab:`${t.titre}, toile ${pc} (${t.format.replace('x',' × ')} cm)`,prix:pp}:{lab:`${t.titre} (${fmt(t)})`,prix:t.prix}];
    document.querySelectorAll('[data-x]:checked').forEach(c=>{const x=vaD.find(y=>y.id===c.dataset.x);if(x)items.push({lab:`${x.titre} (${fmt(x)})`,prix:x.prix})});
    const sub=items.reduce((s,i)=>s+i.prix,0),fp=port(),tot=Math.round((sub+fp)*100)/100,multi=items.length>1||(md==='piece'&&pp),card=t.paiement&&!multi,pay=card||S.paypal;
    const plu=items.length>1;
    buy.innerHTML=`<p class="price">${eur(sub)}</p><p class="mute s" style="margin:-6px 0 14px">${plu?`${items.length} toiles : ${items.map(i=>esc(i.lab)).join(', ')}<br>`:''}${fp?`+ ${eur2(fp)} de livraison${plu?' (une seule fois pour toute la commande)':''}, soit <b style="color:var(--ink)">${eur2(tot)}</b> au total`:'Livraison offerte'}</p>
<div>${card?`<a class="btn" href="${esc(t.paiement)}" target="_blank" rel="noopener">Acheter par carte</a>`:''}
${S.paypal?`<a class="btn${card?' ghost':''}" style="${card?'margin-top:10px':''}" href="https://www.paypal.me/${encodeURIComponent(S.paypal)}/${tot.toFixed(Number.isInteger(tot)?0:2)}EUR" target="_blank" rel="noopener">Payer avec PayPal</a>`:''}
${pay?`<p class="sec-pay">${[card&&'Carte bancaire, Apple Pay ou Google Pay via Stripe',S.paypal&&`PayPal : indiquez ${plu?'les titres':'le titre de l\'œuvre'+(md==='piece'&&pp?' et le numéro de la toile':'')} et votre adresse de livraison dans la note`,multi&&t.paiement&&'Pour payer cette sélection par carte, réservez-la : l\'atelier vous envoie un lien de paiement'].filter(Boolean).join('<br>')}</p>
<p style="margin-top:14px;text-align:center"><button type="button" id="ask" class="u" style="background:none;border:0;font:inherit;color:inherit;cursor:pointer;min-height:44px">${multi?'Réserver cette sélection':'Poser une question'}</button></p>`:`<button class="btn" type="button" id="ask">${plu?'Réserver ces toiles':'Réserver cette œuvre'}</button>`}</div>`;
    const m=`Bonjour${S.artiste?' '+S.artiste:''}, je suis intéressé·e par ${plu?'ces toiles : '+items.map(i=>`« ${i.lab} »`).join(', ')+`, soit ${eur2(tot)} avec la livraison. Sont-elles`:`« ${items[0].lab} », ${eur2(tot)} avec la livraison. Est-elle`} toujours disponible${plu?'s':''} ?`;
    const fillMsg=()=>{$('#msg').value=m;
     if($('#wa'))$('#wa').href=`https://wa.me/${encodeURIComponent(S.whatsapp)}?text=${encodeURIComponent(m)}`;
     if($('#mail'))$('#mail').href=`mailto:${S.email}?subject=${encodeURIComponent(plu?'Plusieurs toiles':t.titre)}&body=${encodeURIComponent(m)}`};
    if($('#box').classList.contains('open'))fillMsg();
    $('#ask').onclick=()=>{fillMsg();$('#box').classList.add('open');$('#msg').focus()};
   };
   document.querySelectorAll('[name=mode],#piece,[data-x]').forEach(e=>e.onchange=render);render();
   const sh=$('#share');if(sh)sh.onclick=async()=>{
    const url=location.href,txt=fill(T.partage_message||'Regarde cette toile : « {titre} ».').replace(/\{titre\}/g,t.titre);
    if(navigator.share){try{await navigator.share({title:t.titre,text:txt,url})}catch(e){}return}
    if(/Android|iPhone|iPad/i.test(navigator.userAgent)){location.href=`https://wa.me/?text=${encodeURIComponent(txt+' '+url)}`;return}
    navigator.clipboard.writeText(txt+' '+url).then(()=>sh.textContent='Lien copié',()=>prompt('Copiez ce lien :',url));
   };
   const cp=$('#copy');if(cp)cp.onclick=()=>navigator.clipboard.writeText($('#msg').value).then(()=>cp.textContent='Copié',()=>{$('#msg').select();cp.textContent='Sélectionné'});
   const vs=$('#va-sec');if(vs){vs.hidden=!vaL.length;const vm=$('#va-mur');if(vm)vm.innerHTML=vaL.length?grpBox([t,...vaL],t.id,`« ${t.titre} » (encadrée) avec les toiles qui vont avec, à l'échelle : ${grpW([t,...vaL])} de large en une rangée.`):'';$('#va').innerHTML=vaL.map(work).join('');const vt=$('#va-t');if(vt)vt.innerHTML=inline(T.va_titre||'Va avec');const vx=$('#va-x');if(vx)vx.innerHTML=T.va_texte?paras(T.va_texte):''}
   $('#more').innerHTML=all.filter(x=>x.id!==t.id&&!va.has(x.id)&&!off(x)).slice(0,3).map(work).join('');
   scrollTo(0,0);
  };
  addEventListener('hashchange',show);show();
 },
 legal(){
  const b=v=>v?esc(v):'<span class="blank">à compléter</span>',mail=L.email||S.email;
  const manque=[L.nom,L.statut,L.siret,L.adresse,mail,L.frais_retour,L.mediateur].some(v=>!v);
  $('#legalbox').innerHTML=`<h1>Mentions légales</h1>
${manque?'<p class="mute s">Les zones surlignées sont à compléter dans l\'admin, rubrique « Mentions légales ». Ce modèle n\'est pas un avis juridique.</p>':''}
<h2>Éditeur du site</h2><p>${b(L.nom)}${S.nom?' · '+esc(S.nom):''}<br>Statut : ${b(L.statut)}<br>SIRET : ${b(L.siret)}<br>Adresse : ${b(L.adresse)}<br>E-mail : ${b(mail)}</p>
<h2>Hébergement</h2><p>${b(L.hebergeur)}</p>
<h2>Données personnelles</h2><p>Le site ne dépose pas de cookies publicitaires. Les paiements sont traités par Stripe ou PayPal ; le nom, l'adresse de livraison et l'e-mail servent uniquement à expédier la commande. Pour toute demande d'accès ou de suppression : ${b(mail)}.</p>
<h1 id="cgv" style="margin-top:72px">Conditions générales de vente</h1>
<h2>Objet</h2><p>Vente à distance de tableaux originaux, chacun en un seul exemplaire.</p>
<h2>Prix</h2><p>Les prix sont indiqués en euros, toutes taxes comprises.${port()?` Les frais de livraison (${esc(eur2(port()))} par commande) s'ajoutent au prix des œuvres et sont indiqués avant le paiement.`:' La livraison est offerte.'}${L.franchise_tva?' TVA non applicable, article 293 B du Code général des impôts.':''}</p>
<h2>Commande et paiement</h2><p>${payOn?'La commande est ferme après paiement sur la page sécurisée de Stripe ou de PayPal. Une confirmation est envoyée par e-mail.':"L'œuvre se réserve par message. L'atelier confirme sa disponibilité et le moyen de paiement ; la commande est ferme après réception du paiement, et l'œuvre n'est expédiée qu'ensuite."}</p>
<h2>Livraison</h2><p>Zone de livraison : ${b(L.pays_livraison)}. Frais de livraison : ${esc(portTxt())}. Expédition ${esc(S.delaiEnvoi||'')}, en envoi suivi et assuré.</p>
<h2>Droit de rétractation et retours</h2><p>L'acheteur dispose d'un délai de rétractation de 14 jours à compter de la réception (article L221-18 du Code de la consommation)${Number(S.essaiJours)>14?`, porté à ${esc(S.essaiJours)} jours par l'atelier`:''}. Frais de retour : ${b(L.frais_retour)}. Le remboursement intervient au plus tard 14 jours après réception de l'œuvre retournée.</p>
<h2>Médiation</h2><p>Médiateur de la consommation : ${b(L.mediateur)}.</p>
${L.complement?'<h2>Informations complémentaires</h2>'+paras(L.complement):''}`;
  if(location.hash){const el=document.getElementById(location.hash.slice(1));if(el)el.scrollIntoView()}
 },
 infos(){
  $('#faqbox').innerHTML=(T.faq||[]).filter(q=>q&&q.question).map(q=>`<details><summary>${esc(q.question)}</summary>${paras(q.reponse)}</details>`).join('');
  if(location.hash){const el=document.getElementById(location.hash.slice(1));if(el)el.scrollIntoView()}
  $('#contactbox').innerHTML=contacts.length?`<dl class="spec">${contacts.map(([k,v])=>`<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>`:'<p class="mute">Les coordonnées de l\'atelier seront indiquées ici.</p>';
 }
};
document.querySelectorAll('[data-s]').forEach(e=>e.textContent=S[e.dataset.s]??'');
document.querySelectorAll('[data-t]').forEach(e=>{const v=T[e.dataset.t];if(v!=null)e.innerHTML='inline' in e.dataset?inline(v):paras(v)});
if(render[page])render[page](all);
}
const slug=x=>String(x||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'oeuvre';
function prep(list){const seen={};return (list||[]).filter(t=>t&&t.titre&&t.format).map(t=>{let id=t.id||slug(t.titre);if(seen[id])id+='-'+(++seen[id]);else seen[id]=1;return{...t,id,prix:Number(t.prix)||0,image:(t.image||'').replace(/^\//,''),mini:(t.mini||'').replace(/^\//,''),photos_toiles:(Array.isArray(t.photos_toiles)?t.photos_toiles:[]).filter(Boolean).map(x=>String(x).replace(/^\//,'')),va_avec:Array.isArray(t.va_avec)?t.va_avec:(t.va_avec?[t.va_avec]:[]),pieces_vendues:Array.isArray(t.pieces_vendues)?t.pieces_vendues:(t.pieces_vendues?[t.pieces_vendues]:[])}})}
const j=u=>fetch(u,{cache:'no-cache'}).then(r=>{if(!r.ok)throw 0;return r.json()});
Promise.all([j('data/site.json'),j('data/tableaux.json'),j('data/textes.json').catch(()=>({})),page==='legal'?j('data/legal.json').catch(()=>({})):{}]).then(([s,t,tx,lg])=>{S=s||{};T=tx||{};L=lg||{};go(prep(t))})
 .catch(()=>{const m=document.querySelector('main');if(m)m.insertAdjacentHTML('afterbegin','<p class="pad sec mute">Le site n\'a pas pu être chargé. Rechargez la page.</p>')});
}
