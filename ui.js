// Panels, CV sheet, links and code rain. The 3D scene listens for the "section" event.
const MOBILE=matchMedia('(max-width:760px) and (max-aspect-ratio:5/4),(max-aspect-ratio:9/10)');
{
const $=s=>document.querySelector(s), still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const keys=Object.keys(SECTIONS), ALIAS={award:'projects',skills:'edu'};
let cur=null;
const logo=l=>l?`<img class="lo" src="logo-${l}.${/ericsson|together|meta|ieee|love/.test(l)?'svg':'webp'}" width="52" height="52" alt="">`:'';
const item=(e,open)=>e.head?`<h4>${e.head}</h4>`:`<details name="rec" ${open?'open':''}><summary${e.l?' class="lg"':''}>${logo(e.l)}<div><h3>${e.t}</h3><span>${e.m}</span></div></summary><div class="in">${e.h}</div></details>`;
$('#layers').innerHTML=keys.map(k=>`<div class="q"><button class="qt" data-k="${k}"><span>${SECTIONS[k].title}</span></button><button class="cube"><span class="pl"></span><span class="st">${'<span class="f"><span class="tx"></span></span>'.repeat(4)}</span></button></div>`).join('');
$('#tabs').innerHTML=keys.map(k=>`<button data-k="${k}">${SECTIONS[k].title}</button>`).join('');
const G='アイウエオカキクケコサシスセソタチツテト0123456789';
function show(k,focus){
  k=ALIAS[k]||k;if(!SECTIONS[k])k=null; if(k===cur)return; cur=k;
  document.body.classList.toggle('open',!!k);
  if(k){const s=SECTIONS[k]; $('#ptitle').textContent=s.title; $('#body').innerHTML=s.html||s.items.map((e,i)=>item(e,i===(at[k]||0))).join('');$('#body').scrollTop=0;{const o=$('#body details[open]');if(o&&at[k])$('#body').scrollTop=o.offsetTop-$('#body').offsetTop-4}
    document.querySelectorAll('#tabs button').forEach(b=>{const on=b.dataset.k===k;b.setAttribute('aria-current',on);if(on)$('#tabs').scrollLeft=b.offsetLeft-90});
    if(focus)$('#ptitle').focus({preventScroll:true})}
  dispatchEvent(new CustomEvent('section',{detail:k}))}
// each section is an object that turns with its ring; a is how many quarter turns it has made
const at={},cubes=[...document.querySelectorAll('.q')].map((q,i)=>({p:q.querySelector('.pl'),c:q.querySelector('.cube'),f:[...q.querySelectorAll('.f')],t:[...q.querySelectorAll('.tx')],k:keys[i],L:TICK[keys[i]],h:[],n:-1,a:0,d:i%2?-1:1,w:0}));
window.turn=(i,a,w)=>{const o=cubes[i];if(w&&w!==o.w){o.w=w;o.a=NaN}
 if(a===o.a)return;o.a=a;for(const m of[Math.floor(a+1e-6),Math.ceil(a-1e-6)]){const j=((m%4)+4)%4,x=((m%o.L.length)+o.L.length)%o.L.length;if(o.h[j]!==x){o.h[j]=x;const e=o.L[x];o.t[j].innerHTML=`<b>${e[0]}</b><i>${e[1]}</i><u>${e[3]}</u>`}}
 o.f.forEach((f,j)=>{let e=((j-a)%4+4)%4;if(e>2)e-=4;const k=Math.max(0,1-Math.abs(e)*1.9);f.style.opacity=k;f.style.visibility=k?'visible':'hidden';f.style.transform=`translate3d(${(o.d*e*54).toFixed(1)}px,0,0)`});   // the words travel with the object
 const n=((Math.round(a)%o.L.length)+o.L.length)%o.L.length;if(n!==o.n){o.n=n;at[o.k]=typeof o.L[n][2]==='number'?o.L[n][2]:0;o.c.setAttribute('aria-label',o.L[n].filter((_,q)=>q!==2).join('. ')+' Open details')}};
// a finger can spin an object: it follows the hand, its ring turns with it, and it settles on the nearest face
const DR=cubes.map(()=>({v:0,s:0,to:0,on:false,x:0,m:0}));
window.drag=(i,dt)=>{const d=DR[i];if(dt&&!d.on&&(d.v!==d.to||d.s)){for(let k=0;k<4;k++){const h=dt/4;d.s+=((d.to-d.v)*150-d.s*17)*h;d.v+=d.s*h}if(Math.abs(d.to-d.v)<.0008&&Math.abs(d.s)<.01){d.v=d.to;d.s=0}}return d.v};
window.lit=i=>{const q=cubes[i].c.parentNode;q.classList.remove('lit');void q.offsetWidth;q.classList.add('lit')};
cubes.forEach((o,i)=>{const d=DR[i],c=o.c;c.addEventListener('pointerdown',e=>{d.x=e.clientX;d.b=d.v;d.m=0;d.on=true;d.t=e.timeStamp});
 c.addEventListener('pointermove',e=>{if(!d.on)return;const x=e.clientX-d.x;if(!d.m&&Math.abs(x)>7){d.m=1;try{c.setPointerCapture(e.pointerId)}catch{}}if(d.m)d.v=d.b-o.d*x/o.w*.95});
 const up=e=>{if(!d.on)return;d.on=false;if(d.m){const g=d.v-d.b,f=Math.abs(g)/Math.max(1,e.timeStamp-d.t)*1000;d.to=Math.round(d.b)+(Math.abs(g)>.3||f>.9?Math.sign(g):0);if(d.to!==Math.round(d.b)){lit(i);window.SURGE?.(i,.9)}}else d.to=Math.round(d.b)};
 c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);c.addEventListener('lostpointercapture',up)});
const LY=$('#layers');addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){LY.style.setProperty('--mx',(e.clientX/innerWidth*2-1).toFixed(3));LY.style.setProperty('--my',(e.clientY/innerHeight*2-1).toFixed(3))}},{passive:true});
// the small page with the details of one entry
let ci=0,cx=0;const card=$('#card'),fill=(i,x,way)=>{const o=cubes[i],n=o.L.length;ci=i;cx=x=(x+n)%n;const e=o.L[x],S=SECTIONS[o.k];let t,m,h,l;if(S.items){({t,m,h,l}=S.items[e[2]])}else{t=e[0];m=e[3];const d=document.createElement('div');d.innerHTML=S.html;h=[...d.querySelectorAll('.row')].filter(r=>{const q=r.querySelector('small').textContent;return q===e[2]||e[2]==='Email'&&q==='Phone'}).map(r=>r.outerHTML).join('')}
 $('#cs').textContent=S.title;$('#cn').textContent=`${x+1} of ${n}`;const b=$('#cb');b.className='';b.innerHTML=`<div class="hd">${logo(l)}<div><h2 id="ct">${t}</h2><p>${m}</p></div></div><div class="in">${h}</div>`;b.scrollTop=0;if(way){void b.offsetWidth;b.className=way>0?'l':'r'}};
// the small page grows out of the block that was touched, and folds back into it
const from=i=>{const a=cubes[i].p.getBoundingClientRect(),b=card.getBoundingClientRect();return`perspective(1200px) translate3d(${a.x+a.width/2-b.x-b.width/2}px,${a.y+a.height/2-b.y-b.height/2}px,0) rotateY(0deg) scale(${a.width/b.width},${a.height/b.height})`},flat='perspective(1200px) translate3d(0,0,0) rotateY(0deg) scale(1,1)';
window.openCard=(i,x=cubes[i].n)=>{fill(i,Math.max(0,x));if(card.open)return;card.showModal();lit(i);window.SURGE?.(i,1.2);if(!still){card.animate([{transform:from(i),opacity:.5,borderRadius:'14px',backgroundColor:'#b8752a'},{opacity:1,offset:.4},{transform:flat,opacity:1,borderRadius:'2px',backgroundColor:'#120d08'}],{duration:560,easing:'cubic-bezier(.16,1,.3,1)'});for(const e of card.children)e.animate([{opacity:0},{opacity:0,offset:.35},{opacity:1}],{duration:560})}};
let shut=0;const fold=()=>{if(still||shut||!card.open){if(!shut)card.close();return}shut=1;const a=card.animate([{transform:flat,opacity:1},{transform:from(ci),opacity:0}],{duration:240,easing:'cubic-bezier(.5,0,.9,.4)',fill:'forwards'});a.onfinish=()=>{card.close();a.cancel();shut=0}};
cubes.forEach((o,i)=>o.c.onclick=e=>{if(DR[i].m&&e.detail){DR[i].m=0;return}openCard(i)});card.addEventListener('cancel',e=>{e.preventDefault();fold()});$('#cx').onclick=fold;$('#cp').onclick=()=>fill(ci,cx-1,-1);$('#cq').onclick=()=>fill(ci,cx+1,1);card.addEventListener('click',e=>{if(e.target===card)fold()});
window.go=k=>{ try{ if((location.hash.slice(1)||null)!==k) history.pushState(null,'',k?'#'+k:'#3d')}catch{} show(k,true)};
HOLO.mini($('#mini'),()=>!document.body.classList.contains('three'));
// the 3D version loads only when someone asks for it
const in3d=()=>{const h=location.hash.slice(1);return h==='3d'||!!SECTIONS[ALIAS[h]||h]};let loading,top=0;
const load=f=>new Promise((r,j)=>{const s=document.createElement('script');s.src=f;s.onload=r;s.onerror=j;document.head.append(s)});
const fetch3d=()=>loading??=load('https://cdn.jsdelivr.net/npm/three@0.159.0/build/three.min.js').then(()=>load('figure.js'));
for(const e of['pointerenter','pointerdown','focus'])$('#enter').addEventListener(e,()=>fetch3d().catch(()=>{loading=null}),{once:true});   // start fetching as the finger lands
async function route(){
  if(card.open&&!in3d())card.close();if(!in3d()){if(document.body.classList.contains('three')){show(null);document.body.classList.remove('three');if(!window.STAGE)document.body.classList.remove('intro');scrollTo(0,top)}return}
  const lab=$('#enter span');
  if(!document.body.classList.contains('three')){top=scrollY;const C=document.body.classList;
    if(!window.STAGE)C.add('intro');C.add('three');lab.textContent='Enter 3D version';   // black at once; the entrance starts out of it
    if(!window.STAGE){
      try{await fetch3d();if(!in3d())return;size();if(!window.SCENE){window.SCENE=1;await load('scene.js')}}
      catch{loading=null;window.SCENE=0;C.remove('three','intro');scrollTo(0,top);lab.textContent='3D could not load. Try again';try{history.replaceState(null,'',location.pathname+location.search)}catch{}return}
      if(window.STAGE&&STAGE.IT.t>=STAGE.IT.end)C.remove('intro');if(!in3d())return}
    else{size();dispatchEvent(new Event('resize'))}}
  show(location.hash.slice(1))}
addEventListener('hashchange',route);addEventListener('popstate',route);
$('#enter').onclick=e=>{e.preventDefault();try{history.pushState(null,'','#3d')}catch{}route()};
$('#back').onclick=()=>{try{history.pushState(null,'',location.pathname+location.search)}catch{}route()};
{const shown=['Winner of','OCR for','Egyptian','BeMyChef','DPU-Net','Love for'];
 $('#rest').innerHTML=SECTIONS.projects.items.filter(e=>!shown.some(x=>e.t.startsWith(x))).map(e=>{const d=document.createElement('div');d.innerHTML=e.h;const b=d.querySelector('.big div');let g='';if(b){g=b.querySelector('b').textContent;b.querySelector('b').remove();g=`<b><strong>${g} ${b.textContent}</strong></b>`}
  return `<div class="r"><div><h3>${e.t}</h3><p>${d.querySelector('p').innerHTML}</p><div class="l">${[...d.querySelectorAll('a')].map(a=>{a.removeAttribute('class');return a.outerHTML}).join('')}</div></div><div class="s">${g}${e.m}</div></div>`}).join('');
 $('#all').onclick=()=>{const r=$('#rest'),o=r.hidden;r.hidden=!o;$('#all').setAttribute('aria-expanded',o);$('#all').textContent=o?'Show fewer projects':'See all 10 projects'}}
$('#home').addEventListener('click',e=>{if(e.target.closest('[data-cv]'))$('#cv').showModal()});
for(const id of['#layers','#tabs'])$(id).addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(b)go(b.dataset.k)});
$('#close').onclick=()=>go(null);
addEventListener('keydown',e=>{ if($('#cv').open||e.metaKey||e.ctrlKey||e.altKey)return;if(card.open){if(e.key==='ArrowRight')fill(ci,cx+1,1);if(e.key==='ArrowLeft')fill(ci,cx-1,-1);return}
  if(!document.body.classList.contains('three'))return;if(e.key==='Escape'&&cur)go(null);
  if(cur&&(e.key==='ArrowRight'||e.key==='ArrowLeft'))go(keys[(keys.indexOf(cur)+(e.key==='ArrowRight'?1:keys.length-1))%keys.length])});
let mt;const say=t=>{$('#msg').textContent=t;$('#msg').classList.add('on');clearTimeout(mt);mt=setTimeout(()=>$('#msg').classList.remove('on'),1800)};
for(const id of['#body','#cb'])$(id).addEventListener('click',async e=>{if(e.target.closest('[data-cv]')){$('#cv').showModal();return}const c=e.target.closest('[data-copy]');if(!c)return;try{await navigator.clipboard.writeText(c.dataset.copy);say('Copied')}catch{say('Press and hold the text to copy it')}});
// CV
const C=CV; $('#sheet').innerHTML=`<h2>${C.name}</h2><p class="c">${C.head}<br>${C.contact}</p>`+C.parts.map(p=>`<h3>${p.h}</h3>`+(p.p?`<p>${p.p}</p>`:'')+(p.e||[]).map(x=>`<div class="e"><strong>${x[0]}</strong><time>${x[1]}</time><p>${x[2]}</p></div>`).join('')+(p.s?`<div class="s">${p.s.map(x=>`<strong>${x[0]}</strong><span>${x[1]}</span>`).join('')}</div>`:'')).join('');
$('#cvx').onclick=()=>$('#cv').close();
$('#cv').addEventListener('click',e=>{if(e.target===$('#cv'))$('#cv').close()});
window.makePdf=async()=>{ if(!window.jspdf)await new Promise((r,j)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js';s.onload=r;s.onerror=j;document.head.append(s)});
  const d=new jspdf.jsPDF({unit:'pt',format:'a4'}),L=44,W=507;let y=46;
  const put=(t,s,b,c,x=L,w=W)=>{d.setFont('helvetica',b?'bold':'normal');d.setFontSize(s);d.setTextColor(c);const l=d.splitTextToSize(t,w);if(y+l.length*s*1.25>815){d.addPage();y=48}d.text(l,x,y);y+=l.length*s*1.25};
  // body text in which <strong> parts are set in bold
  const rich=(t,s,c)=>{if(!t.includes('<strong>'))return put(t,s,0,c);d.setFontSize(s);d.setTextColor(c);let x=L;
    t.split(/<\/?strong>/).forEach((q,i)=>{d.setFont('helvetica',i%2?'bold':'normal');for(const w of q.match(/\s+|\S+/g)||[]){const n=d.getTextWidth(w);if(w.trim()&&x+n>L+W){x=L;y+=s*1.25}if(w.trim())d.text(w,x,y);if(w.trim()||x>L)x+=n}});y+=s*1.25};
  put(C.name,24,1,'#0a2238');put(C.head,11,1,'#1d6fa5');put(C.contact,9,0,'#3f617c');
  for(const p of C.parts){y+=4;if(y>770){d.addPage();y=48}put(p.h,12.5,1,'#0a2238');d.setDrawColor('#1d6fa5');d.line(L,y-9,L+W,y-9);y+=4;
    if(p.p)put(p.p,9,0,'#1b2f40');
    for(const x of p.e||[]){if(y>790){d.addPage();y=48}d.setFont('helvetica','normal');d.setFontSize(9);d.setTextColor('#3f617c');d.text(x[1],L+W,y,{align:'right'});put(x[0],10.2,1,'#0a2238',L,410);rich(x[2],9,'#1b2f40');y+=1.5}
    for(const x of p.s||[]){const y0=y;put(x[0],9,1,'#0a2238',L,140);const y1=y;y=y0;put(x[1],9,0,'#1b2f40',L+145,W-145);y=Math.max(y,y1)}}
  return d.output('blob')};
// on a normal web host the CV downloads as an ordinary file
if(!window.claude?.use){$('#dl').hidden=false;$('#dl').onclick=async()=>{$('#dl').textContent='Preparing';try{const a=document.createElement('a');a.href=URL.createObjectURL(await makePdf());a.download='CV-KarlJingkunHou.pdf';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9e3)}catch{}$('#dl').textContent='Download PDF'}}
window.claude?.use?.('downloads').then(dl=>{if(!dl)return;$('#dl').hidden=false;$('#dl').onclick=async()=>{$('#dl').textContent='Preparing';try{await dl.save({filename:'CV-KarlJingkunHou.pdf',data:await makePdf()})}catch{}$('#dl').textContent='Download PDF'}}).catch(()=>{});
// code rain
const cv=$('#rain'),g=cv.getContext('2d');let cols,fs,last=0;window.RAIN={boost:0};
const size=()=>{const s=Math.min(devicePixelRatio,1.5);cv.width=innerWidth*s;cv.height=innerHeight*s;fs=Math.round(17*s);cols=Array.from({length:Math.ceil(cv.width/fs)},()=>({y:Math.random()*cv.height/fs,v:.25+Math.random()*.6}));g.fillStyle='#030a14';g.fillRect(0,0,cv.width,cv.height);for(let i=0;i<70;i++)rain(1)};
function rain(){g.fillStyle='rgba(3,10,20,.07)';g.fillRect(0,0,cv.width,cv.height);g.font=fs+'px monospace';
  cols.forEach((c,i)=>{if(i%2)return;const a=c.y|0;c.y+=c.v*(1+RAIN.boost*2.5);if((c.y|0)!==a){g.fillStyle=i%6===0?'#7fd6ff':'#2a7fb4';g.fillText(G[Math.random()*G.length|0],i*fs,(c.y|0)*fs)}if(c.y*fs>cv.height+60&&Math.random()>.96)c.y=-2})}
size();addEventListener('resize',size);
if(!still){const loop=t=>{if(t-last>(RAIN.boost>.15?45:110)&&!document.hidden&&document.body.classList.contains('three')){last=t;rain();RAIN.boost*=.95;cv.classList.toggle('on',RAIN.boost>.25)}requestAnimationFrame(loop)};requestAnimationFrame(loop)}
route();
}
