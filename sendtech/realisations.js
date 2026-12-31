// AJOUTER UNE RÉALISATION : une ligne par projet, fichiers dans media/
//  cat : "web", "visuel", "maintenance" ou "vinyle"
//  image : capture ou photo · video : fichier MP4 (facultatif) · lien : adresse du site (facultatif)
// Exemple :
// {cat:"web", titre:"Nom du client", texte:"Ce qu'on a fait.", image:"media/client.webp", lien:"https://exemple.com"},
// {cat:"maintenance", titre:"Réparation PC", texte:"Avant / après.", video:"media/repa.mp4", image:"media/repa.webp"},
const PROJETS=[];

// AVIS : uniquement de vrais avis, avec l'accord du client
// {nom:"Prénom N.", texte:"Son avis."},
const AVIS=[];

const CATS={web:['r1','Sites web'],visuel:['r2','Visuels'],maintenance:['r3','Maintenance'],vinyle:['r4','Personnalisation vinyle']};
const el=(tag,props={},...kids)=>{const n=Object.assign(document.createElement(tag),props);n.append(...kids);return n};
const tr=(tag,key,text,props)=>{const n=el(tag,props,text);n.dataset.i=key;return n};
const gallery=document.getElementById('gallery');

// Sans projet, un emplacement "bientôt" par catégorie
(PROJETS.length?PROJETS:Object.keys(CATS).map(cat=>({cat}))).forEach(p=>{
  const media=p.video?el('video',{src:p.video,poster:p.image||'',controls:true,preload:'none'})
    :p.image?el('img',{src:p.image,alt:p.titre||'',loading:'lazy'})
    :tr('div','avenir','Bientôt',{className:'empty'});
  const card=el('article',{},media,tr('small',...CATS[p.cat]));
  card.dataset.cat=p.cat;
  if(p.titre)card.append(el('h3',{textContent:p.titre}));
  if(p.texte)card.append(el('p',{textContent:p.texte}));
  if(p.lien)card.append(tr('a','voir','Voir le site',{href:p.lien,target:'_blank',rel:'noopener'}));
  gallery.append(card);
});

document.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('[data-f]').forEach(x=>x.setAttribute('aria-pressed',x===b));
  [...gallery.children].forEach(c=>c.hidden=b.dataset.f!=='all'&&c.dataset.cat!==b.dataset.f);
});

if(AVIS.length){
  document.getElementById('avis').hidden=false;
  AVIS.forEach(a=>document.getElementById('quotes').append(el('blockquote',{},el('p',{textContent:a.texte}),el('cite',{textContent:a.nom}))));
}
