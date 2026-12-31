// ÉQUIPE : photo carrée (WebP, 600 px idéalement) dans media/ ; rôle à compléter
const EQUIPE=[
 {nom:"Pascal Valery",role:"",photo:"media/pascal.webp"},
 {nom:"Mamadou Seydou Diallo",role:"",photo:"media/seydou.webp"},
 {nom:"Claude Hounkpatin",role:"",photo:"media/claude.webp"},
 {nom:"Cheikh Lo Diop",role:"",photo:""},
 {nom:"Henry Dapina",role:"",photo:""}
];
document.querySelectorAll('.team').forEach(list=>EQUIPE.forEach(m=>{
  const li=document.createElement('li'),mots=m.nom.split(' ');
  const img=document.createElement(m.photo?'img':'b');
  if(m.photo){img.src=m.photo;img.alt=m.nom;img.loading='lazy'}else{img.textContent=mots[0][0]+mots.at(-1)[0];img.ariaHidden='true'}
  const role=document.createElement('small');role.textContent=m.role;
  li.append(img,m.nom,role);list.append(li);
}));
