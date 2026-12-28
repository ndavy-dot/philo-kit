const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
/* ---------- façade ---------- */
// token : x, y, largeur, hauteur, couleur, texte, nom, rôle
const V='#00503a',O='#ff681d',C='#dbd0b9',B='#eeefea';
const T={
VOLUME:[31,235,31,31,C,'','Volume','Volume général du casque et du haut-parleur.','rond'],
SOUND:[78,235,31,31,B,'SOUND','Sound / Edit','Choisir un son. Avec SHIFT : l\'éditer (coupe, enveloppe, temps).'],
MAIN:[126,235,31,31,B,'MAIN','Main / Commit','L\'accueil. Change de scène avec − et +. Avec SHIFT : garde la scène et la copie.'],
TEMPO:[172,235,31,31,B,'TEMPO','Tempo / Loop','Règle le BPM (X) et le métronome (Y). Avec SHIFT : boucle un passage.'],
'X~':[267,235,31,31,O,'X','Bouton X','Premier réglage du mode affiché : niveau, début, temps du delay…','rond'],
'Y~':[314,235,31,31,V,'Y','Bouton Y','Second réglage du mode affiché : hauteur, longueur, répétitions…','rond'],
KEYS:[31,275,31,17,B,'KEYS','Keys','Étale un son sur les 12 pads comme un clavier.'],
SAMPLE:[267,283,31,31,O,'SAMPLE','Sample / Chop','Enregistrer un son. Avec SHIFT : le découper.'],
TIMING:[314,283,31,31,V,'TIMING','Timing / Correct','Précision, swing et répétition de note. Avec SHIFT : recaler.'],
FADER:[31,306,31,17,B,'FADER','Fader','Tiens-le et presse un pad pour choisir ce que pilote le curseur.'],
FX:[267,330,31,31,B,'FX','FX / Output','Effet principal et punch-in. Avec SHIFT : compresseur et sidechain.'],
ERASE:[314,330,31,31,B,'ERASE','Erase / System','Effacer. Avec SHIFT : réglages système.'],
'FADER~':[31,368,31,75,C,'','Curseur','Volume du groupe choisi, ou la fonction que tu lui donnes.','curs'],
MINUS:[267,377,31,31,B,'−','Moins','Valeur, pas ou page précédente.'],
PLUS:[314,377,31,31,B,'+','Plus','Valeur, pas ou page suivante.'],
SHIFT:[31,431,31,17,B,'SHIFT','Shift','Ouvre la seconde fonction de chaque touche.'],
RECORD:[267,424,31,31,O,'REC','Record','Prépare l\'enregistrement de notes dans le motif.'],
PLAY:[314,424,31,31,V,'PLAY','Play','Lecture et arrêt.'],
INPUT:[94,8,32,16,O,'INPUT','Input','Entrée son. C\'est ici que se branche le Ting.'],
OUTPUT:[32,8,32,16,C,'OUTPUT','Output','Sortie casque ou enceinte.'],
USB:[267,8,32,16,C,'USB','USB-C','Alimentation, sauvegarde et audio vers le Mac.'],
POWER:[326,8,34,16,O,'ON','Power','Interrupteur.']};
[['A',283,'BATTERIE','Groupe batterie. Avec SHIFT : nouveau motif.'],['B',330,'BASSE','Groupe basse. Avec SHIFT : annuler.'],['C',377,'MÉLODIE','Groupe mélodie. Avec SHIFT : copier.'],['D',424,'SFX','Groupe SFX, tes sons et ta voix. Avec SHIFT : coller.']].forEach(g=>T[g[0]]=[78,g[1],31,31,B,'','Groupe '+g[2].toLowerCase().replace('sfx','SFX'),g[3],'grp'+g[0]]);
const HAUT={7:'LEVEL',8:'PITCH',9:'TIME',4:'LPF',5:'HPF',6:'→ FX',1:'ATK',2:'REL',3:'PAN',DOT:'TUNE',0:'VEL',ENTER:'MOD'};
[[7,126,283],[8,172,283],[9,219,283],[4,126,330],[5,172,330],[6,219,330],[1,126,377],[2,172,377],[3,219,377],['DOT',126,424],[0,172,424],['ENTER',219,424]].forEach(([k,x,y])=>T[k]=[x,y,31,31,k==='DOT'?O:B,k==='DOT'?'.':k==='ENTER'?'ENTER':''+k,'Pad '+(k==='DOT'?'point':k),'Joue un son du groupe, ou une note en mode KEYS. Le mot au-dessus indique la fonction du curseur : '+HAUT[k]+'.','pad']);
const NOM={A:'BATTERIE',B:'BASSE',C:'MÉLODIE',D:'SFX',MP:'− / +',MINUS:'−',PLUS:'+','X~':'TOURNE X','Y~':'TOURNE Y','FADER~':'CURSEUR',DOT:'.',RECORD:'REC'};
const vues=k=>k==='MP'?['MINUS','PLUS']:[k];
const touches=s=>s?s.split(/[>+]/):[];
const puces=s=>s.split('>').map(c=>c.split('+').map((k,i,a)=>`<kbd class="${['TIMING','PLAY','Y~'].includes(k)?'v':['SAMPLE','RECORD','X~','DOT'].includes(k)?'o':''}">${NOM[k]||k}</kbd>`).join('<i aria-label="en tenant, presse">+</i>')).join('<i aria-label="puis">›</i>');
const clair=s=>s.split('>').map(c=>{const a=c.split('+').map(k=>NOM[k]||k);return a.length>1?'tiens '+a[0]+', puis '+a.slice(1).join(' et '):a[0]}).join(', puis ');
const ICO={A:'<ellipse cx="0" cy="-3" rx="8" ry="3"/><path d="M-8-3v7c0 4 16 4 16 0v-7"/>',B:'<path d="M9-9 0 0"/><circle cx="-3" cy="3" r="6"/>',C:'<path d="M-9-6H9V7H-9zM-3-6V7M3-6V7"/>',D:'<circle r="8.5"/><circle r="2.5"/>'};
function facade(actifs=[],ecran='',choix=null){
 const on=new Set(actifs.flatMap(vues));let s='';
 for(const [k,[x,y,w,h,c,t,n,,f]] of Object.entries(T)){
  const a=on.has(k),px=x-w/2,py=y-h/2,sombre=c===V,ink=sombre?'#fff':'#00382a';
  let g='';
  if(f==='rond')g=`<circle cx="${x}" cy="${y}" r="15.5" fill="${c}" stroke="#00261b"/><path d="M${x} ${y-14}v8" stroke="${ink}" stroke-width="2"/>`;
  else if(f==='curs')g=`<rect x="${x-3}" y="${py}" width="6" height="${h}" fill="#00261b"/><rect x="${px+3}" y="${y-2}" width="${w-6}" height="15" fill="${O}" stroke="#00261b"/>`;
  else g=`<rect x="${px}" y="${py}" width="${w}" height="${h}" rx="1.5" fill="${c}" stroke="#00261b"/>`;
  if(f&&f.startsWith('grp'))g+=`<g transform="translate(${x} ${y})" fill="none" stroke="${k==='D'?O:'#00382a'}" stroke-width="2">${ICO[k]}</g>`;
  if(t){const z=t.length===1?15:t.length>5?6.4:t.length>4?7:7.6;g+=`<text x="${x}" y="${f==='rond'?y+9:y+z*.35}" text-anchor="middle" font-size="${f==='rond'?11:z}" font-weight="800" fill="${ink}">${t}</text>`}
  if(f==='pad')g+=`<text x="${x}" y="${py-3}" text-anchor="middle" font-size="6.2" font-weight="600" fill="#eeefea">${HAUT[k]}</text>`;
  if(a)g+=f==='rond'?`<circle class="hal" cx="${x}" cy="${y}" r="20" fill="none" stroke="#fff" stroke-width="5"/><circle cx="${x}" cy="${y}" r="20" fill="none" stroke="${O}" stroke-width="3"/>`:`<rect class="hal" x="${px-4}" y="${py-4}" width="${w+8}" height="${h+8}" fill="none" stroke="#fff" stroke-width="5"/><rect x="${px-4}" y="${py-4}" width="${w+8}" height="${h+8}" fill="none" stroke="${O}" stroke-width="3"/>`;
  s+=`<g data-b="${k}"${choix?` role="button" tabindex="0" aria-label="${n}"`:''} opacity="${on.size&&!a&&!choix?.42:1}">${g}</g>`;
 }
 const lab=actifs.length&&!choix?'Façade de l\'EP-40, touches concernées : '+[...on].map(k=>NOM[k]||k).join(', '):'Façade de l\'EP-40';
 let tr='';for(let i=0;i<9;i++)for(let j=0;j<9;j++)if((i-4)**2+(j-4)**2<20)tr+=`<circle cx="${262+i*7}" cy="${36+j*7}" r="2"/>`;
 const vis=[[8,24],[227,24],[8,102],[227,102]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.5" fill="none" stroke="#00503a"/>`).join('');
 return `<svg class="mach" viewBox="-4 -4 354 480" role="${choix?'group':'img'}" aria-label="${lab}"><rect x="-1" y="-1" width="348" height="474" rx="4" fill="${V}" stroke="#eeefea"/><rect y="16" width="235" height="94" fill="${B}"/><rect x="235" y="16" width="111" height="94" fill="#0a6248"/>${vis}<text x="20" y="62" font-size="33" font-weight="800" fill="${V}">RIDDIM</text><text x="21" y="80" font-size="13" font-weight="600" fill="${O}">EP-40, dessin simplifié</text><g fill="#00261b">${tr}<circle cx="243" cy="102" r="2.5" stroke="${O}"/></g><rect x="6" y="115" width="334" height="84" fill="#04231a"/><text x="173" y="${ecran?174:164}" text-anchor="middle" font-size="${ecran?48:15}" font-weight="600" fill="${ecran?O:'#7fd0a4'}" style="font-family:var(--mono)">${ecran||'écran'}</text>${s}</svg>`;
}
function brancheFacade(el,dit){
 const f=k=>{dit(k);$$('[data-b]',el).forEach(g=>g.querySelectorAll('.sel').forEach(x=>x.remove()));const [x,y,w,h]=T[k],r=document.createElementNS('http://www.w3.org/2000/svg','rect');Object.entries({class:'sel',x:x-w/2-4,y:y-h/2-4,width:w+8,height:h+8,fill:'none',stroke:O,'stroke-width':4}).forEach(a=>r.setAttribute(...a));$(`[data-b="${k}"]`,el).append(r)};
 el.addEventListener('click',e=>{const g=e.target.closest('[data-b]');g&&f(g.dataset.b)});
 el.addEventListener('keydown',e=>{const g=e.target.closest('[data-b]');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();f(g.dataset.b)}});
 f('SAMPLE');
}
/* ---------- progression ---------- */
let fait={};try{fait=JSON.parse(localStorage.getItem('ep40')||'{}')}catch(e){}
const garde=()=>{try{localStorage.setItem('ep40',JSON.stringify(fait))}catch(e){}};
const exos=c=>c.blocs.filter(b=>b.ex).map(b=>b.ex.id),nbFait=c=>exos(c).filter(i=>fait[i]).length;
/* ---------- son ---------- */
let ac,sortie,delai,bruit,timer,actives=[],stopUI=null;
function audio(){
 if(!ac){try{navigator.audioSession.type='playback'}catch(e){} // iPhone : jouer même en mode silencieux
  ac=new (window.AudioContext||window.webkitAudioContext)();const k=ac.createDynamicsCompressor();sortie=ac.createGain();sortie.gain.value=.75;sortie.connect(k).connect(ac.destination);
  bruit=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const d=bruit.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
 if(ac.state!=='running')ac.resume(); // iOS met aussi le son en « interrupted »
}
const hz=m=>440*2**((m-69)/12);
let dest=null;const vers=()=>dest||sortie;
function env(t,a,g,d){const v=ac.createGain();v.gain.setValueAtTime(.0001,t);v.gain.linearRampToValueAtTime(g,t+a);v.gain.exponentialRampToValueAtTime(.0001,t+a+d);v.connect(vers());return v}
function osc(t,ty,f,o,d,f2){const s=ac.createOscillator();s.type=ty;s.frequency.setValueAtTime(f,t);if(f2)s.frequency.exponentialRampToValueAtTime(f2,t+d*.7);s.connect(o);s.start(t);s.stop(t+d+.05);actives.push(s);return s}
function filt(ty,f,q,o){const b=ac.createBiquadFilter();b.type=ty;b.frequency.value=f;b.Q.value=q;b.connect(o);return b}
function souffle(t,ty,f,q,g,d,a=.002){const s=ac.createBufferSource();s.buffer=bruit;s.loop=true;s.connect(filt(ty,f,q,env(t,a,g,d)));s.start(t,Math.random());s.stop(t+a+d+.05);actives.push(s)}
const S={
kick:t=>osc(t,'sine',130,env(t,.002,.95,.32),.36,44),
rim:t=>{osc(t,'triangle',820,env(t,.001,.35,.07),.1);souffle(t,'bandpass',2100,3,.5,.06)},
snare:t=>{osc(t,'triangle',190,env(t,.001,.35,.12),.15);souffle(t,'highpass',1500,.7,.4,.16)},
hat:t=>souffle(t,'highpass',7500,.8,.2,.05),
table:t=>{osc(t,'sine',240,env(t,.001,.5,.12),.16,120);souffle(t,'lowpass',900,1,.5,.05)},
basse:(t,m,d=.5)=>{const f=filt('lowpass',420,2,env(t,.012,.6,d));osc(t,'sawtooth',hz(m),f,d);osc(t,'sine',hz(m),env(t,.01,.4,d),d)},
skank:(t,ms)=>ms.forEach(m=>{const f=filt('bandpass',1300,.7,env(t,.004,.22,.13));osc(t,'square',hz(m),f,.18)}),
lead:(t,m,d=.4)=>{const f=filt('lowpass',2400,2,env(t,.01,.2,d));osc(t,'sawtooth',hz(m),f,d);osc(t,'square',hz(m)*1.004,f,d)},
voix:(t,m,d=.32)=>{const o=env(t,.03,.5,d);[[650,6],[1150,8],[2500,9]].forEach(([f,q])=>osc(t,'sawtooth',hz(m),filt('bandpass',f,q,o),d+.05))},
verre:(t,m=88,d=1.1,a=.001)=>[1,2.76,5.4].forEach((r,i)=>osc(t,'sine',hz(m)*r,env(t,a,.3/(i+1),d/(i+1)),a+d)),
piano:(t,ms,d=2.4)=>ms.forEach((m,i)=>{const f=filt('lowpass',950,.6,env(t+i*.012,.015,.17,d));osc(t+i*.012,'triangle',hz(m),f,d);osc(t+i*.012,'sine',hz(m+12)*1.003,f,d)}),
sourd:t=>osc(t,'sine',95,env(t,.004,.9,.3),.34,42),
doux:t=>{souffle(t,'bandpass',1500,.8,.55,.14,.004);osc(t,'triangle',170,env(t,.002,.25,.1),.12)},
grain:(t,d)=>{souffle(t,'bandpass',900,.4,.035,d,.2);for(let i=0;i<d*5;i++)souffle(t+Math.random()*d,'highpass',2500,1,.05+Math.random()*.08,.008)},
texture:(t,d)=>souffle(t,'bandpass',700,.5,.07,d,.4)};
function stop(){clearInterval(timer);timer=null;actives.forEach(s=>{try{s.stop()}catch(e){}});actives=[];dest=null;const f=stopUI;stopUI=null;f&&f()}
// boucle(pas par tour, durée d'un pas, joue(i,t), affiche(i))
function boucle(n,dur,joue,voir,depart=0,unefois=false){
 let i=depart,t=ac.currentTime+.08;const file=[];
 const tic=()=>{while(t<ac.currentTime+.18){if(unefois&&i>=n){if(ac.currentTime>t+.5){stop();return}break}joue(i%n,t);file.push([i%n,t]);i++;t+=dur}
  while(file.length&&file[0][1]<=ac.currentTime)voir(file.shift()[0]);if(actives.length>400)actives=actives.slice(-200)};
 tic();timer=setInterval(tic,40);
}
function bascule(bt,lance){const lib=bt.textContent;bt.addEventListener('click',()=>{if(bt.dataset.j){stop();return}audio();stop();bt.dataset.j=1;bt.textContent='Arrêter';bt.setAttribute('aria-pressed','true');stopUI=()=>{delete bt.dataset.j;bt.textContent=lib;bt.setAttribute('aria-pressed','false');bt.dispatchEvent(new Event('fin'))};lance()})}
/* ---------- grilles ---------- */
// pads en la mineur, du plus grave : . 0 ENTER 1 2 3 4 5 6 7 8 9
const PAD={'.':0,'0':2,E:3,1:5,2:7,3:8,4:10,5:12,6:14,7:15,8:17,9:19};
const BASS=[[0,'.'],[2,'E'],[3,'2'],[6,'2'],[7,'1'],[8,'4'],[10,'1'],[11,'0'],[14,'0']],SKA=[[1,'7'],[3,'7'],[5,'7'],[7,'7'],[9,'8'],[11,'8'],[13,'8'],[15,'8']],LEAD=[[0,'9'],[2,'8'],[3,'7'],[4,'5'],[9,'8'],[10,'6'],[12,'4']];
const AM=[57,60,64],GM=[55,59,62];
const RYT={'One drop':{bpm:75,k:[4,12],r:[4,12],h:[0,2,4,6,8,10,12,14]},Steppers:{bpm:75,k:[0,4,8,12],r:[4,12],h:[0,2,4,6,8,10,12,14]},Dembow:{bpm:95,k:[0,8],r:[3,6,11,14],h:[0,2,4,6,8,10,12,14]}};
RYT['Lo-fi']={bpm:75,k:[0,7,10],r:[4,12],h:[0,2,4,6,8,10,12,14],sw:.05,doux:1};
const BASSL=[[0,'.'],[3,'.'],[4,'3'],[7,'3'],[8,'1'],[11,'1'],[12,'2'],[15,'0']],ACCL=[[0,'7'],[4,'8'],[8,'9'],[12,'4']],LEADL=[[1,'9'],[2,'7'],[5,'5'],[6,'7'],[9,'8'],[10,'7'],[13,'6'],[14,'4']];
const A7={7:[57,60,64,67],8:[53,57,60,64],9:[50,53,57,60],4:[52,55,59,62]};
// huit : 1 = croches sur 2 mesures, 4 = noires sur 4 mesures
const pos=(c,huit)=>huit===4?`${1+(c>>2)}.${1+c%4}.1`:huit?`${1+(c>>3)}.${1+((c%8)>>1)}.${c%2?3:1}`:`1.${1+(c>>2)}.${1+c%4}`;
function lignes(defs,huit){
 const T4=huit===4;
 const tete=Array.from({length:16},(_,c)=>`<span>${T4?1+c%4:huit?(c%2?'':1+((c%8)>>1)):(c%4?'':1+(c>>2))}</span>`).join('');
 return `<div class="gr">${T4?'<div class="nl">'+[1,2,3,4].map(m=>`<span style="flex:1">Mes. ${m}</span>`).join('')+'</div>':huit?'<div class="nl"><span>Mesure 1</span><span>Mesure 2</span></div>':''}<div class="lg" aria-hidden="true">${tete}</div>${defs.map(d=>`<div class="nl"><span>${d.nom}</span></div><div class="lg ${d.v?'v':''}" data-l="${d.id}">${Array.from({length:16},(_,c)=>`<button data-c="${c}" aria-label="${d.nom}, pas ${pos(c,huit)}" aria-pressed="false"></button>`).join('')}</div>`).join('')}</div>`;
}
const defil=(el,c)=>{$$('.lg .on',el).forEach(b=>b.classList.remove('on'));if(c!=null)$$(`.lg button[data-c="${c}"]`,el).forEach(b=>b.classList.add('on'))};
const actif=(el,l,c)=>$(`[data-l="${l}"] [data-c="${c}"]`,el).getAttribute('aria-pressed')==='true';
function touche(el){el.addEventListener('click',e=>{const b=e.target.closest('.lg button');if(b){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');if(b.dataset.n)b.textContent=b.getAttribute('aria-pressed')==='true'?b.dataset.n:''}})}
const GR={
batterie(el,depart='One drop'){
 let bpm=75,R;el.innerHTML=`<h4>Ta batterie sur une mesure</h4><div class="act">${Object.keys(RYT).map(k=>`<button data-r="${k}">${k}</button>`).join('')}</div>${lignes([{id:'h',nom:'Charleston, pad 9',v:1},{id:'r',nom:'Rim ou caisse claire, pad 8'},{id:'k',nom:'Grosse caisse, pad 7'}])}<div class="act"><button class="jouer">Écouter</button><span class="code tp"></span></div><figcaption>Chaque case est un pas. Quatre pas font un temps.</figcaption>`;
 const met=n=>{R=RYT[n];bpm=R.bpm;$$('[data-r]',el).forEach(b=>b.setAttribute('aria-pressed',b.dataset.r===n));for(const l of 'hrk')$$(`[data-l=${l}] button`,el).forEach(b=>b.setAttribute('aria-pressed',R[l].includes(+b.dataset.c)));$('.tp',el).textContent=bpm+' BPM'};
 touche(el);const j=$('.jouer',el);
 $$('[data-r]',el).forEach(b=>b.addEventListener('click',()=>{const m=j.dataset.j;met(b.dataset.r);if(m){stop();j.click()}}));met(depart);
 bascule(j,()=>boucle(16,15/bpm,(i,t)=>{const q=i%4?(R.sw||0):0;actif(el,'k',i)&&S[R.doux?'sourd':'kick'](t+q*.6);actif(el,'r',i)&&S[R.doux?'doux':'rim'](t+(R.doux?.018:0));actif(el,'h',i)&&S.hat(t+q)},c=>defil(el,c)));j.addEventListener('fin',()=>defil(el));
},
basse:el=>notes(el,'La ligne de basse, deux mesures','Basse, pad à presser en mode KEYS',BASS,(t,n)=>S.basse(t,33+PAD[n],.42),1),
skank:el=>notes(el,'Le skank, deux mesures','Accords : 7 = la mineur, 8 = sol',SKA,(t,n)=>S.skank(t,n==='7'?AM:GM),0),
melodie:el=>notes(el,'La mélodie, deux mesures','Mélodie, pad à presser en mode KEYS',LEAD,(t,n)=>S.lead(t,57+PAD[n],.32),0)};
Object.assign(GR,{
lofi:el=>GR.batterie(el,'Lo-fi'),
accordsLofi:el=>notes(el,'Les accords, quatre mesures','Accords : 7 = la m7, 8 = fa 7M, 9 = ré m7, 4 = mi m7',ACCL,(t,n)=>S.piano(t,A7[n]),0,1),
basseLofi:el=>notes(el,'La basse, quatre mesures','Basse, pad à presser en mode KEYS',BASSL,(t,n)=>S.basse(t,33+PAD[n],.6),1,1),
melodieLofi:el=>notes(el,'La mélodie, quatre mesures','Mélodie, pad à presser en mode KEYS',LEADL,(t,n)=>S.verre(t,57+PAD[n],.9,.01),0,1)});
// une mesure de batterie lo-fi, planifiée par noire (c = noire dans la mesure)
function noireLofi(t,c){const p=.2,sw=.05;S.hat(t);S.hat(t+2*p+sw);if(c===0)S.sourd(t);if(c===1)S.sourd(t+3*p+.03);if(c===2)S.sourd(t+2*p+.03);if(c===1||c===3)S.doux(t+.018)}
const nomPad=n=>n==='E'?'↵':n;
function notes(el,titre,nom,seq,son,v,lo){
 const g=lo?4:1;
 el.innerHTML=`<h4>${titre}</h4>${lignes([{id:'n',nom,v}],g)}<div class="act"><button class="jouer">Écouter seul</button><button class="avec">Écouter avec le groupe</button></div><p class="code suitep">${seq.map(([c,n])=>pos(c,g)+' pad '+(n==='E'?'ENTER':n==='.'?'point':n)).join(' · ')}</p><figcaption>↵ = pad ENTER. Touche une note pour l'enlever ou la remettre et entendre ce qu'elle apporte.</figcaption>`;
 seq.forEach(([c,n])=>{const b=$(`[data-c="${c}"]`,$('[data-l]',el));b.setAttribute('aria-pressed','true');b.dataset.n=nomPad(n);b.textContent=nomPad(n);b.style.cssText='font:600 13px var(--mono);overflow:visible;letter-spacing:-.06em'});
 $$('[data-l] button',el).forEach(b=>{if(!b.dataset.n)b.disabled=true});touche(el);
 const m=Object.fromEntries(seq),joue=(i,t)=>{if(m[i]&&actif(el,'n',i))son(t,m[i])};
 [['.jouer',joue],['.avec',(i,t)=>{joue(i,t);if(lo){noireLofi(t,i%4);if(seq!==ACCL){const a=ACCL.find(x=>x[0]===i);a&&S.piano(t,A7[a[1]])}if(seq!==BASSL){const b=BASSL.find(x=>x[0]===i);b&&S.basse(t,33+PAD[b[1]],.6)}return}if([2,6,10,14].includes(i)){S.kick(t);S.rim(t)}S.hat(t);if(seq!==BASS){const b=BASS.find(x=>x[0]===i);b&&S.basse(t,33+PAD[b[1]],.42)}if(seq===LEAD){const s=SKA.find(x=>x[0]===i);s&&S.skank(t,s[1]==='7'?AM:GM)}}]].forEach(([q,f])=>{const b=$(q,el);bascule(b,()=>boucle(16,lo?.8:.4,f,c=>defil(el,c)));b.addEventListener('fin',()=>defil(el))});
}
/* ---------- schémas ---------- */
const bx=(x,y,w,h,t,s='',f='var(--beige)',c='var(--ink)')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" stroke="var(--ink)" stroke-width="2"/><text x="${x+w/2}" y="${y+h/2+(s?-3:6)}" text-anchor="middle" font-size="16" font-weight="800" style="fill:${c}">${t}</text>${s?`<text x="${x+w/2}" y="${y+h/2+16}" text-anchor="middle" font-size="14" style="fill:${c}">${s}</text>`:''}`;
const fl=(x,y)=>`<path d="M${x} ${y}v16m-6-7 6 7 6-7" fill="none" stroke="var(--ink)" stroke-width="2.5"/>`;
const onde=(x,y,w,amp,plafond,graine=1)=>{let p='';for(let i=0;i<=w/4;i++){const e=Math.exp(-i/(w/4)*2.2),a=Math.min(plafond,amp*e*(.55+.45*Math.abs(Math.sin(i*1.7*graine)+Math.sin(i*.63))/1.6));p+=`M${x+i*4} ${y-a}V${y+a}`}return p};
const colonne=(items)=>`<svg viewBox="0 0 340 ${items.length*74-18}" role="img" aria-label="${items.map(i=>i[0]+' : '+i[1]).join('. ')}" style="max-width:460px;margin-inline:auto">${items.map((i,n)=>bx(2,2+n*74,336,52,i[0],i[1],i[2]||'var(--beige)',i[3])+(n<items.length-1?fl(170,56+n*74):'')).join('')}</svg>`;
const FIG={
etages:()=>`<h4>Les cinq étages de l'EP-40</h4>${colonne([['Pad','un son'],['Groupe','12 pads : batterie, basse, mélodie ou SFX'],['Motif','ce que joue un groupe, de 1 à plusieurs mesures'],['Scène','les 4 motifs joués ensemble : un refrain'],['Chanson','les scènes dans l\'ordre',O,'#00190f']])}<figcaption>Un projet contient tout cela, avec son tempo et sa gamme.</figcaption>`,
niveaux:()=>`<h4>Le bon niveau se voit</h4><div class="duo" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr))">${[['Trop bas',12,99,'Du souffle quand tu montes le son.','var(--mute)'],['Juste',44,99,'Des crêtes hautes, jamais plates.','var(--v2)'],['Saturé',110,54,'Sommets coupés, distorsion définitive.',O]].map(([n,a,p,t,c])=>`<div><svg viewBox="0 0 220 130" role="img" aria-label="${n} : ${t}"><path d="M0 9H220M0 121H220" stroke="var(--ink)" stroke-dasharray="4 4"/><path d="${onde(6,65,208,a,p)}" stroke="${c}" stroke-width="3"/></svg><p><b>${n}.</b> ${t}</p></div>`).join('')}</div><figcaption>Les pointillés marquent la limite. Garde de la marge : on peut toujours monter après.</figcaption>`,
tranches:()=>{const m=['Dans','la','cour','di','manche','tout','ré','sonne'],p=['.','0','ENTER','1','2','3','4','5'];return `<h4>Une phrase devient huit pads</h4><svg viewBox="0 0 680 190" role="img" aria-label="Forme d'onde coupée en huit tranches, réparties sur les pads point, 0, ENTER, 1, 2, 3, 4 et 5">${m.map((w,i)=>`<g><rect x="${i*85}" y="0" width="83" height="104" fill="${i%2?'var(--beige)':'var(--bg)'}"/><path d="${onde(i*85+6,52,70,44,99,1+i*.13)}" stroke="var(--v2)" stroke-width="2.6"/><path d="M${i*85+41} 108v16m-5-6 5 6 5-6" stroke="var(--ink)" stroke-width="2" fill="none"/><rect x="${i*85+14}" y="130" width="54" height="42" fill="${i?'#eeefea':O}" stroke="var(--ink)" stroke-width="2"/><text x="${i*85+41}" y="157" text-anchor="middle" font-size="${p[i].length>1?14:20}" font-weight="800" style="fill:#00261b">${p[i]}</text></g>`).join('')}</svg><p class="code">${m.map((w,i)=>p[i]+' = '+w).join(' · ')}</p><figcaption>Exemple de découpe sur les syllabes. En parts égales, les coupes tombent à intervalles fixes.</figcaption>`},
registres:()=>{const r=[['Grosse caisse',0,22,V],['Basse',6,34,V],['Ambiance',30,72,'#3f9b6c'],['Accords (skank)',38,66,'#3f9b6c'],['Voix',34,82,O],['Mélodie',50,86,'#3f9b6c'],['Charleston, clés',78,100,O]];return `<h4>Qui habite à quel étage ?</h4><svg viewBox="0 0 340 268" role="img" aria-label="Répartition des sons du grave à l'aigu : ${r.map(a=>a[0]).join(', ')}" style="max-width:500px;margin-inline:auto">${[25,50,75].map(x=>`<path d="M${x*3.4} 0V240" stroke="var(--ink)" opacity=".25"/>`).join('')}${r.map(([n,a,b,c],i)=>`<text x="${a*3.4>170?a*3.4+(b-a)*3.4:a*3.4+1}" text-anchor="${a*3.4>170?'end':'start'}" y="${13+i*34}" font-size="14" font-weight="600">${n}</text><rect x="${a*3.4}" y="${18+i*34}" width="${(b-a)*3.4}" height="11" fill="${c}" stroke="var(--ink)"/>`).join('')}<text x="0" y="262" font-size="14" class="m">grave</text><text x="170" y="262" text-anchor="middle" font-size="14" class="m">médium</text><text x="340" y="262" text-anchor="end" font-size="14" class="m">aigu</text></svg><figcaption>Repères approximatifs. La voix et les accords se croisent : c'est pourquoi le skank est très court.</figcaption>`},
chaine:()=>`<h4>De la machine au fichier</h4>${colonne([['EP-40','niveaux, puis performance'],['Câble USB-C','audio numérique, OS 2.5'],['GarageBand sur ton Mac','trois prises stéréo'],['Finition','début, fondu, limiteur'],['Fichier WAV','et une sauvegarde du projet',O,'#00190f']])}`};
/* ---------- blocs spéciaux ---------- */
const padsHTML=(o,chauds=[])=>`<div class="pads">${['7','8','9','4','5','6','1','2','3','.','0','ENTER'].map(k=>`<div class="${chauds.includes(k)?'h':''}"><b>${k}</b><span>${o[k]||''}</span></div>`).join('')}</div>`;
const NOTE={'.':'la',0:'si',ENTER:'do',1:'ré',2:'mi',3:'fa',4:'sol',5:'la',6:'si',7:'do',8:'ré',9:'mi'};
const BLOC={
fig:(el,v)=>{el.innerHTML=FIG[v]()},
grille:(el,v)=>GR[v](el),
ting:el=>{el.innerHTML=`<h4>Le micro Ting en un coup d'œil</h4><div class="duo"><svg viewBox="0 0 260 330" role="img" aria-label="Dessin du Ting : poignée verte à gauche, boutons orange, vert et blanc à droite" style="max-width:290px;margin-inline:auto"><path d="M44 96v110" stroke="${V}" stroke-width="22"/><path d="M44 101h30M44 201h30" stroke="${V}" stroke-width="14"/><rect x="70" y="10" width="120" height="250" fill="${C}" stroke="#00261b" stroke-width="2"/><rect x="70" y="10" width="120" height="128" fill="#eeefea" stroke="#00261b" stroke-width="2"/>${Array.from({length:11},(_,i)=>`<path d="M80 ${22+i*10.5}H180" stroke="#00503a" stroke-width="3"/>`).join('')}<circle cx="130" cy="75" r="30" fill="#00503a"/><text x="130" y="205" text-anchor="middle" font-size="22" font-weight="800" style="fill:#00503a">TING FX</text><rect x="190" y="40" width="16" height="30" fill="${O}" stroke="#00261b"/><rect x="190" y="80" width="16" height="30" fill="#3f9b6c" stroke="#00261b"/><rect x="190" y="120" width="16" height="30" fill="#fff" stroke="#00261b"/><rect x="120" y="260" width="20" height="16" fill="${O}"/><path d="M130 276q-24 12 0 18t0 16 0 18" fill="none" stroke="#3f9b6c" stroke-width="5"/>${[['1',18,150],['2',224,60],['3',224,100],['4',224,140]].map(([n,x,y])=>`<circle cx="${x}" cy="${y}" r="13" fill="var(--ink)"/><text x="${x}" y="${y+5}" text-anchor="middle" font-size="15" font-weight="800" style="fill:var(--bg)">${n}</text>`).join('')}</svg><ol><li><b>Poignée verte.</b> Pousse-la pour ouvrir le micro. Sa position dose l'effet.</li><li><b>Bouton orange.</b> Change l'effet : aucun, Echo, Spring, Pixie, Robot.</li><li><b>Bouton vert.</b> Choisit l'un des 4 sons rangés dans le micro.</li><li><b>Bouton blanc.</b> Joue ce son.</li></ol></div><figcaption>Dessin simplifié. Le Ting se met en veille après 5 minutes sans usage.</figcaption>`},
verre:el=>{const L=[['Original','verre tel quel',t=>S.verre(t)],['− 12 demi-tons','il devient cloche',t=>S.verre(t,76,1.8)],['Attaque douce','il devient nappe',t=>S.verre(t,76,1.6,.7)],['Coupé court','il devient percussion',t=>S.verre(t,88,.09)],['À l\'envers','il aspire le temps suivant',t=>{[1,2.76,5.4].forEach((r,i)=>{const g=ac.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.3/(i+1),t+1.1);g.gain.linearRampToValueAtTime(.0001,t+1.13);g.connect(vers());osc(t,'sine',hz(88)*r,g,1.15)})}]];
 el.innerHTML=`<h4>Un seul verre, cinq sons</h4><div class="act">${L.map((l,i)=>`<button data-i="${i}">${l[0]}</button>`).join('')}</div><p class="dit" aria-live="polite">Touche un bouton pour comparer.</p>`;
 el.addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(!b)return;audio();stop();L[b.dataset.i][2](ac.currentTime+.03);$('.dit',el).innerHTML=`<b>${L[b.dataset.i][0]}</b> : ${L[b.dataset.i][1]}.`})},
accords:el=>{el.innerHTML=`<h4>Deux accords, trois pads chacun</h4><div class="act"><button data-a="0">La mineur</button><button data-a="1">Sol majeur</button></div><div class="ici"></div><figcaption>La forme « un pad sur deux » marche avec toutes les notes de la gamme. Essaie ENTER, 2, 4.</figcaption>`;
 const m=(i,son)=>{$('.ici',el).innerHTML=padsHTML(NOTE,i?['4','6','8']:['.','ENTER','2']);$$('[data-a]',el).forEach(b=>b.setAttribute('aria-pressed',b.dataset.a==i));if(son){audio();stop();[0,.4,.8].forEach(d=>S.skank(ac.currentTime+.03+d,i?GM:AM))}};m(0);
 $$('[data-a]',el).forEach(b=>b.addEventListener('click',()=>m(+b.dataset.a,1)))},
accords7:el=>{const L=[['La mineur 7',['.','ENTER','2','4'],7],['Fa majeur 7',['3','5','7','9'],8],['Ré mineur 7',['1','3','5','7'],9],['Mi mineur 7',['2','4','6','8'],4]];
 el.innerHTML=`<h4>Quatre accords, quatre pads chacun</h4><div class="act">${L.map((l,i)=>`<button data-a="${i}">${l[0]}</button>`).join('')}</div><div class="ici"></div><figcaption>Dans cet ordre, ils forment la boucle de la chanson.</figcaption>`;
 const m=(i,son)=>{$('.ici',el).innerHTML=padsHTML(NOTE,L[i][1]);$$('[data-a]',el).forEach(b=>b.setAttribute('aria-pressed',b.dataset.a==i));if(son){audio();stop();S.piano(ac.currentTime+.03,A7[L[i][2]])}};m(0);
 $$('[data-a]',el).forEach(b=>b.addEventListener('click',()=>m(+b.dataset.a,1)))},
melange:el=>{const L=[['Lo-fi sur one drop',(i,t)=>{const c=i%8;if(i%8===0)S.piano(t,A7[ACCL[i>>3][1]]);if(c===2||c===6){S.kick(t);S.rim(t)}S.hat(t);if(c===0||c===6)S.basse(t,33+PAD[BASSL[(i>>3)*2][1]],.5)}],['Skank fatigué',(i,t)=>{const c=i%8;if(c%2)S.piano(t,A7[ACCL[i>>3][1]],.22);if(c%2===0)noireLofi(t,c/2);if(c===0||c===6)S.basse(t,33+PAD[BASSL[(i>>3)*2][1]],.5)}],['Dub de nuit',(i,t)=>{const c=i%16,b=BASS.find(x=>x[0]===c);if(i%2===0)noireLofi(t,(i%8)/2);b&&S.basse(t,33+PAD[b[1]],.42);if(i===12)[0,.6,1.2,1.8,2.4].forEach((d,k)=>{const v=ac.createGain();v.gain.value=.5**k;v.connect(sortie);dest=v;S.voix(t+d,69,.25);dest=null})}]];
 el.innerHTML=`<h4>Trois mélanges à écouter</h4><div class="act">${L.map((l,i)=>`<button data-m="${i}">${l[0]}</button>`).join('')}</div><figcaption>Quatre mesures en boucle. Tout est en la mineur à 75 BPM, donc tout se combine.</figcaption>`;
 $$('[data-m]',el).forEach((b,i)=>bascule(b,()=>boucle(32,.4,L[i][1],()=>{})))},
tempsLofi:el=>BLOC.temps(el,'nuit'),
punch:el=>{el.innerHTML=`<h4>Les punch-in : tiens FX et presse…</h4>${padsHTML({7:'coupures rythmées',8:'octave en dessous',9:'bitcrush, son cassé',4:'filtre : garde le grave',5:'filtre : garde l\'aigu',6:'envoi dans l\'effet principal',1:'répétition',2:'arrêt de bande',3:'filtre qui tremble','.':'hauteur au hasard',0:'pads au hasard',ENTER:'bégaiement'},['1','2','4','6'])}<figcaption>En orange, les quatre à apprendre d'abord. Carte établie d'après le K.O. II, la machine sœur : confirme chaque pad à l'oreille.</figcaption>`},
fader:el=>{el.innerHTML=`<h4>Ce que peut piloter le curseur : tiens FADER et presse…</h4>${padsHTML({7:'LEVEL, volume',8:'PITCH, hauteur',9:'TIME, étirement',4:'LPF, filtre grave',5:'HPF, filtre aigu',6:'→ FX, envoi d\'effet',1:'ATK, attaque',2:'REL, fin du son',3:'PAN, gauche droite','.':'TUNE, accord',0:'VEL, force',ENTER:'MOD, modulation'},['7','4','6'])}<figcaption>Ces mots sont imprimés au-dessus des pads. SHIFT + FADER remet tout à zéro.</figcaption>`},
effets:el=>{
 const L=[['Sec','Aucun effet : la voix est collée à toi.'],['Delay','Des répétitions espacées, en rythme avec le morceau.'],['Reverb','Une pièce apparaît autour de la voix.'],['Filtre','Les aigus disparaissent, comme derrière une porte.'],['Distorsion','Du grain et de la densité.']];
 el.innerHTML=`<h4>La même phrase, cinq identités</h4><div class="act">${L.map((l,i)=>`<button data-i="${i}">${l[0]}</button>`).join('')}</div><p class="dit" aria-live="polite">Une voix imitée chante quatre notes. Compare d'abord « Sec » et « Delay ».</p>`;
 el.addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(!b)return;const i=+b.dataset.i;audio();stop();const g=ac.createGain();
  if(i===3){g.connect(filt('lowpass',480,1.5,sortie))}else if(i===4){const w=ac.createWaveShaper(),c=new Float32Array(257),z=ac.createGain();for(let k=0;k<257;k++)c[k]=Math.tanh((k/128-1)*9);w.curve=c;z.gain.value=.3;g.connect(w).connect(z).connect(sortie)}else g.connect(sortie);
  if(i===1){const d=ac.createDelay(2),f=ac.createGain(),w=ac.createGain();d.delayTime.value=.6;f.gain.value=.45;w.gain.value=.6;g.connect(d);d.connect(f).connect(d);d.connect(w).connect(sortie);setTimeout(()=>{f.gain.value=0;d.disconnect()},7000)}
  if(i===2){const n=ac.sampleRate*2.2|0,bf=ac.createBuffer(2,n,ac.sampleRate);for(let c=0;c<2;c++){const x=bf.getChannelData(c);for(let k=0;k<n;k++)x[k]=(Math.random()*2-1)*(1-k/n)**3}const cv=ac.createConvolver();cv.buffer=bf;g.connect(cv).connect(sortie)}
  dest=g;const t=ac.currentTime+.05;[69,72,71,67].forEach((m,k)=>S.voix(t+k*.3,m,.24));S.rim(t+1.5);dest=null;$('.dit',el).innerHTML=`<b>${L[i][0]}.</b> ${L[i][1]}`})},
temps:(el,lo)=>{
 const nuit=lo==='nuit';
 const ordre=nuit?[3,2,1,1,2,4,1,1,2,3]:[5,3,2,2,1,1,2,2,1,1,4,4,1,1,6],nomS=nuit?{1:'Complet',2:'Posé',3:'Accords',4:'Pont'}:{1:'Refrain',2:'Couplet',3:'Rythme',4:'Dub',5:'Intro',6:'Fin'};
 const C2=nuit?{Batterie:[1,2],Basse:[1,2],Accords:[1,2,3,4],Mélodie:[1,4],Voix:[1,4],Texture:[1,2,3,4]}:{Batterie:[1,2,3,4],Basse:[1,2,3,4],Accords:[1,2,6],Mélodie:[1],Voix:[1,2,4,5,6],Texture:[5,6]};
 const mn=p=>{const s=Math.round(p*12.8);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
 el.innerHTML=`<h4>${nuit?'« La cour, la nuit », 40 mesures':'« La cour, dimanche », 60 mesures'}</h4><div class="scroll"><div class="time" style="--n:${ordre.length}"><div><span>Position</span>${ordre.map((s,i)=>`<button data-p="${i}" aria-label="Position ${i+1}, ${nomS[s]}, à ${mn(i)}">${i+1}</button>`).join('')}</div><div><span>Scène</span>${ordre.map(s=>`<span class="n">${s} ${nomS[s]}</span>`).join('')}</div>${Object.entries(C2).map(([n,l])=>`<div><span>${n}</span>${ordre.map(s=>`<i class="${l.includes(s)?(n==='Voix'?'o':'x'):''}"></i>`).join('')}</div>`).join('')}</div></div><div class="act"><button class="jouer">Écouter la maquette</button><span class="dit" aria-live="polite">${nuit?'2 min 08':'3 min 12'} à 75 BPM</span></div><figcaption>Couleur : l'instrument joue. ${nuit?'La batterie disparaît une seule fois au milieu : c\'est le pont.':'Regarde comme la texture revient à la fin, et comme chaque refrain est précédé d\'un moment plus vide.'} Sur téléphone, fais glisser le tableau.</figcaption>`;
 let dep=0;const j=$('.jouer',el);
 // ds : croche globale. 32 croches par position
 const nuitJoue=(i,t)=>{const s=ordre[i>>5],a=n=>C2[n].includes(s),m=i%32;if(m===0)S.grain(t,12.6);if(m%2){if(a('Voix')&&[13,29].includes(m))S.voix(t,64,.22);return}const q=m/2,f=l=>l.find(x=>x[0]===q);if(a('Batterie'))noireLofi(t,q%4);let x;if(x=f(ACCL))S.piano(t,A7[x[1]]);if(a('Basse')&&(x=f(BASSL)))S.basse(t,33+PAD[x[1]],.6);if(a('Mélodie')&&(x=f(LEADL)))S.verre(t,57+PAD[x[1]],.9,.01);if(a('Voix')&&m===12)S.voix(t,67,.3)};
 const joue=(i,t)=>{const p=i>>5,s=ordre[p],c=i%16,m=i%32,a=n=>C2[n].includes(s);
  if(a('Batterie')){if(s===1?c%2===0:[2,6,10,14].includes(c))S.kick(t);if([2,6,10,14].includes(c))(s===1?S.snare:S.rim)(t);S.hat(t);if(m===31)S.table(t)}
  if(a('Basse')){const b=BASS.find(x=>x[0]===c);b&&S.basse(t,33+PAD[b[1]],.42)}
  if(a('Accords')){const k=SKA.find(x=>x[0]===c);k&&S.skank(t,k[1]==='7'?AM:GM)}
  if(a('Mélodie')){const k=LEAD.find(x=>x[0]===c);k&&S.lead(t,57+PAD[k[1]],.3)}
  const ph={1:{0:69,1:69,2:72,4:71,5:71,8:67,9:69,10:69,16:69,18:72,20:71},2:{0:64,1:64,2:67,3:69,8:67,9:67,10:64,16:64,17:64,18:67,19:69,24:62,25:64},4:{0:69,7:72,20:71},5:{16:69},6:{0:69,1:69,2:72,4:71,5:71,8:67,9:69,10:69}}[s];if(ph&&ph[m])S.voix(t,ph[m],.3);
  if(a('Texture')&&m===0)S.texture(t,12.4)};
 const voir=i=>{const p=i>>5;if(voir.p===p)return;voir.p=p;$$('[data-p]',el).forEach(b=>b.classList.toggle('on',b.dataset.p==p));$('.dit',el).textContent=`${mn(p)} : ${nomS[ordre[p]]}`};
 bascule(j,()=>{voir.p=-1;boucle(ordre.length*32,.4,nuit?nuitJoue:joue,voir,dep*32,true)});j.addEventListener('fin',()=>{$$('.on',el).forEach(b=>b.classList.remove('on'))});
 $$('[data-p]',el).forEach(b=>b.addEventListener('click',()=>{stop();dep=+b.dataset.p;j.click();dep=0}))},
memo:el=>{el.innerHTML=`<label for="q"><b>Que veux-tu faire ?</b></label><input id="q" type="search" placeholder="copier, scène, tempo…"><div class="memo"></div><p class="vide" hidden>Aucun geste trouvé. Essaie un mot plus court.</p>`;
 const n=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),f=()=>{const q=n($('#q').value.trim()),l=MEMO.filter(m=>n(m[0]+' '+m[1]).includes(q));$('.memo',el).innerHTML=l.map(m=>`<div><b>${m[0]}</b><span class="k etapes" style="display:flex;flex-wrap:wrap;gap:5px;align-items:center" aria-label="${clair(m[1])}">${puces(m[1])}</span></div>`).join('');$('.vide',el).hidden=!!l.length};f();$('#q').addEventListener('input',f)}
};
function exo(el,x){
 el.className='ex';let i=x.pas.findIndex(p=>p[0]);
 el.innerHTML=`<div class="t"><h3>${x.t}</h3><p>${x.d}</p></div><div class="corps"><div class="scene"><div><div class="dess"></div><div class="pas"><button data-d="-1" aria-label="Étape précédente">−</button><span class="code"></span><button data-d="1" aria-label="Étape suivante">+</button></div></div></div><ol class="etapes">${x.pas.map((p,n)=>`<li><button data-n="${n}"><span>${p[0]?`<span class="k" role="img" aria-label="${clair(p[0])}">${puces(p[0])}</span>`:''}<span class="tx"></span></span></button></li>`).join('')}</ol></div>${x.oreille?`<p class="oreille"><b>Contrôle d'oreille.</b> ${x.oreille}</p>`:''}${x.piege?`<p class="piege"><b>Piège courant.</b> ${x.piege}</p>`:''}<label class="fait"><input type="checkbox" ${fait[x.id]?'checked':''}> Exercice fait</label>`;
 // un lien ne peut pas vivre dans un bouton : il passe juste après
 $$('.tx',el).forEach((s,n)=>{const h=x.pas[n][1],m=h.match(/<a [^>]+>.*?<\/a>/);s.innerHTML=h.replace(/<\/?a[^>]*>/g,'');if(m){const d=document.createElement('p');d.style.cssText='padding:0 14px 13px 54px';d.innerHTML=m[0].replace('<a ','<a target="_blank" rel="noopener" ');s.closest('li').append(d)}});
 const va=n=>{i=(n+x.pas.length)%x.pas.length;const p=x.pas[i];$('.dess',el).innerHTML=facade(touches(p[0]),p[2]||'');$$('.etapes button',el).forEach((b,k)=>k===i?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current'));$('.pas .code',el).textContent=`étape ${i+1}/${x.pas.length}`};
 va(Math.max(0,i));
 el.addEventListener('click',e=>{const d=e.target.closest('[data-d]'),n=e.target.closest('[data-n]');if(d)va(i+ +d.dataset.d);else if(n)va(+n.dataset.n)});
 $('.fait input',el).addEventListener('change',e=>{if(e.target.checked)fait[x.id]=1;else delete fait[x.id];garde();entete()});
}
/* ---------- pages ---------- */
function entete(){const t=COURS.flatMap(exos),n=t.filter(i=>fait[i]).length;$('#prog').textContent=`${n}/${t.length} exercices`}
function accueil(v){
 v.innerHTML=`<section class="hero"><div class="dans"><div class="txt"><h1>De ta première prise à ta première chanson</h1><p>Un cours pratique pour l'EP-40 Riddim et son micro Ting. Tu fabriques une chanson reggae complète avec les sons de chez toi et ta voix, puis sa version lo-fi hip-hop.</p><p><a class="bouton fort" href="#reglages">Commencer le cours</a></p><div class="role" aria-live="polite"></div></div><div class="jeu"></div></div></section>
 <section class="sec dans"><h2>Le parcours</h2><div class="plan">${COURS.map(c=>{const n=exos(c).length,f=nbFait(c);return `<a href="#${c.id}"><h3>${c.titre}</h3><p>${c.but}</p>${n?`<span class="code">${f}/${n} exercices faits</span><span class="jauge"><i style="width:${f/n*100}%"></i></span>`:''}</a>`}).join('')}</div></section>
 <section class="sec fin dans"><h2>Comment t'en servir</h2><div class="duo"><div class="fig"><h3>À côté de la machine</h3><p>Pose ton téléphone ou ton ordinateur près de l'EP-40. Touche une étape : les boutons à presser s'allument sur le dessin.</p><p><span class="k etapes" style="display:inline-flex;gap:5px;align-items:center">${puces('SHIFT+SAMPLE')}</span> : tiens la première touche, presse la seconde.</p><p><span class="k etapes" style="display:inline-flex;gap:5px;align-items:center">${puces('SOUND>A>7')}</span> : presse-les l'une après l'autre.</p></div><div class="fig"><h3>Un chapitre par séance</h3><p>Lis, écoute l'exemple, fais l'exercice, puis passe le « contrôle d'oreille » avant de cocher. Ta progression reste dans ce navigateur.</p><p>Les quatre pads de gauche portent des dessins : tambour, guitare, clavier et disque. Le cours les appelle BATTERIE, BASSE, MÉLODIE et SFX.</p></div></div></section>`;
 const j=$('.jeu',v);j.innerHTML=facade([],'',1);brancheFacade(j,k=>{$('.role',v).innerHTML=`<b>${T[k][6]}</b><p>${T[k][7]}</p><p class="code">Touche un autre bouton du dessin.</p>`});
}
function chapitre(v,c){
 const i=COURS.indexOf(c),av=COURS[i-1],ap=COURS[i+1];
 v.innerHTML=`<section class="tete"><div class="dans"><h1>${c.titre}</h1><p class="but">${c.but}</p></div></section><div class="dans cols" style="padding-top:26px"></div><nav class="suite dans" aria-label="Suite du cours"><a class="bouton" href="#${av?av.id:'accueil'}">${av?'Avant : '+av.titre:'Accueil'}</a>${ap?`<a class="bouton fort" href="#${ap.id}">Ensuite : ${ap.titre}</a>`:''}</nav>`;
 const z=$('.cols',v);c.blocs.forEach(b=>{const e=document.createElement(b.fig||b.grille||(typeof b==='object'&&!b.ex&&!b.memo)?'figure':'section');z.append(e);
  if(typeof b==='string'){e.innerHTML=b;e.style.cssText='display:grid;gap:12px';$$('a[href^=http]',e).forEach(a=>{a.target='_blank';a.rel='noopener'})}
  else if(b.ex)exo(e,b.ex);else{const k=Object.keys(b)[0];e.className='fig';BLOC[k](e,b[k])}});
}
function route(init){
 stop();const id=location.hash.slice(1),c=COURS.find(x=>x.id===id),v=$('#vue');c?chapitre(v,c):accueil(v);
 $$('#nav a').forEach(a=>{const o=a.hash==='#'+(c?c.id:'accueil');o?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');if(o){const n=$('#nav');n.scrollLeft=a.offsetLeft-n.offsetLeft-40}});
 entete();if(init!==true)scrollTo(0,0);
}
$('#nav').innerHTML='<a href="#accueil">Accueil</a>'+COURS.map(c=>`<a href="#${c.id}">${c.court}</a>`).join('');
addEventListener('hashchange',route);document.addEventListener('visibilitychange',()=>{if(document.hidden&&ac)stop()});route(true);
