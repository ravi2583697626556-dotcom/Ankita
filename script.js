/* photo files: keep these next to index.html. Change a name here to swap a photo */
const IMG={p1:'img__1_.png',p2:'img__7_.png',p3:'img__6_.png',p4:'img__4_.png',p5:'img__5_.png',p6:'img__3_.png',p7:'img__2_.png',p8:'img__8_.png',p9:'img__10_.png',p10:'img__11_.png',p11:'img__9_.png',p12:'img__12_.png',p13:'img__13_.png',p14:'img__14_.png'};
document.querySelectorAll("img[data-k]").forEach(i=>i.src=IMG[i.dataset.k]);
const $=s=>document.querySelector(s);
const P=n=>IMG['p'+n];
const ALL=[...Array(14)].map((_,i)=>i+1);
const CAT={casual:[2,3,4,5,6,7,8],saree:[1,12,13,14],floral:[9,10,11]};

/* name letters */
$('#name').innerHTML=[...'Ankita'].map((c,i)=>`<span style="--i:${i}">${c}</span>`).join('');

/* petals */
$('#petals').innerHTML=Array.from({length:16},()=>`<i class="pt" style="left:${Math.random()*100}%;font-size:${14+Math.random()*16}px;animation-duration:${10+Math.random()*10}s;animation-delay:${-Math.random()*14}s;--sw:${Math.random()*120-60}px;font-style:normal">🌸</i>`).join('');

/* moods + lightbox */
let cur=0;
const LK=[[3,'big','chill mode'],[6,'','sunny walk'],[5,'','looking cool'],[2,'','wall of fame'],[7,'','twirl!'],[8,'','pose ready'],[4,'','peacock day']];
$('#m1').innerHTML=LK.map(([n,c,t])=>`<figure class="${c}" data-n="${n}"><img src="${P(n)}" alt="Ankita photo ${n}" loading="lazy"><figcaption>${t}</figcaption></figure>`).join('');
const lb=$('#lb'),lbi=$('#lb img');
const MOODS={m3:[10,11,9]};
const SR=[[14,'all smiles'],[1,'pure grace'],[12,'the pallu'],[13,'side glance']];
$('#m2').innerHTML=SR.map(([n,t])=>`<figure data-n="${n}"><div><img src="${P(n)}" alt="Ankita in a saree" loading="lazy"></div><figcaption>${t}</figcaption></figure>`).join('');
for(const k in MOODS)$('#'+k).innerHTML=MOODS[k].map(n=>`<img src="${P(n)}" alt="Ankita photo ${n}" data-n="${n}" loading="lazy">`).join('');
document.querySelector('.moods').onclick=e=>{const t=e.target.closest('[data-n]');if(!t)return;const n=t.dataset.n;cur=ALL.indexOf(+n);show()};
function show(){lbi.src=P(ALL[cur]);lb.classList.add('on')}
const step=d=>{cur=(cur+d+ALL.length)%ALL.length;show()};
$('#lb .nx').onclick=e=>{e.stopPropagation();step(1)};
$('#lb .pv').onclick=e=>{e.stopPropagation();step(-1)};
lb.onclick=()=>lb.classList.remove('on');
addEventListener('keydown',e=>{if(!lb.classList.contains('on'))return;
  if(e.key==='Escape')lb.classList.remove('on');if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});

/* film strip */
$('#strip').innerHTML=[...ALL,...ALL].map(n=>`<img src="${P(n)}" alt="" loading="lazy">`).join('');

/* reveal on scroll */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));

/* confetti */
const cv=$('#cf'),cx=cv.getContext('2d');let bits=[],run=false;
const rs=()=>{cv.width=innerWidth;cv.height=innerHeight};rs();addEventListener('resize',rs);
function burst(n=140){
  const cols=['#e8758f','#f2c066','#6f9ec4','#fff','#f6a5b8'];
  for(let i=0;i<n;i++)bits.push({x:innerWidth/2,y:innerHeight*.45,vx:(Math.random()-.5)*16,vy:-Math.random()*14-3,g:.28,r:Math.random()*6+3,c:cols[i%5],a:Math.random()*6});
  if(!run){run=true;loop()}
}
function loop(){
  cx.clearRect(0,0,cv.width,cv.height);
  bits=bits.filter(b=>b.y<cv.height+20);
  bits.forEach(b=>{b.vy+=b.g;b.x+=b.vx;b.y+=b.vy;b.a+=.2;cx.fillStyle=b.c;cx.fillRect(b.x,b.y,b.r,b.r*Math.abs(Math.cos(b.a))+1)});
  bits.length?requestAnimationFrame(loop):(run=false)
}

/* cake */
$('#cds').innerHTML=[72,96,120,144,168].map(x=>`<rect x="${x-3}" y="56" width="6" height="36" rx="2" fill="#fff7f1"/><rect x="${x-3}" y="68" width="6" height="4" fill="#e8758f"/><path class="fm" d="M${x} 32C${x+8} 44 ${x+6} 54 ${x} 54C${x-6} 54 ${x-8} 44 ${x} 32Z" fill="#ffd36a" style="filter:drop-shadow(0 0 8px #ffb347)"/><circle class="sm" cx="${x}" cy="44" r="5" fill="#bbb"/>`).join('');
$('#cakebox button').onclick=()=>{
  const c=$('#cakebox');if(c.classList.contains('out'))return;
  c.classList.add('out');$('#hint').textContent='Wish made! May every one of them come true. ✨';burst(200);setTimeout(()=>burst(120),700)};

/* music: put your song next to index.html and name it a.mp3 */
const bgm=$('#bgm'),mb=$('#music');
const ui=()=>{mb.textContent=bgm.paused?'🔇':'🎵';mb.classList.toggle('on',!bgm.paused);mb.setAttribute('aria-label',bgm.paused?'Play music':'Pause music')};
bgm.addEventListener('canplay',()=>{mb.hidden=false;ui()});
bgm.addEventListener('play',ui);bgm.addEventListener('pause',ui);
mb.onclick=()=>{bgm.paused?bgm.play().catch(()=>{}):bgm.pause()};
const startMusic=()=>bgm.play().catch(()=>{});


/* loader */
const dc=['#e8758f','#f2c066','#6f9ec4','#f6a5b8','#c9a7f2','#ffffff'];
$('#deco').innerHTML='<div class="bunt">'+Array.from({length:14},(_,i)=>`<i style="--i:${i};background:${dc[i%5]};margin-top:${Math.round(Math.sin(i/13*Math.PI)*14)}px"></i>`).join('')+'</div>'
+Array.from({length:9},(_,i)=>`<b class="bl" style="left:${4+i*11.5}%;background:${dc[i%6]};--d:${7+Math.random()*5}s;--dl:${-Math.random()*9}s;--sw:${Math.random()*40-20}px"></b>`).join('')
+Array.from({length:14},()=>`<em class="sq" style="left:${Math.random()*100}%;top:${Math.random()*100}%;animation-delay:${-Math.random()*3}s">✦</em>`).join('')
+Array.from({length:8},()=>`<u class="lp" style="left:${Math.random()*100}%;animation-duration:${7+Math.random()*6}s;animation-delay:${-Math.random()*10}s;--sw:${Math.random()*80-40}px">🌸</u>`).join('');
$('#ht').innerHTML=[...'Happy Birthday'].map((c,i)=>`<span style="--i:${i}">${c===' '?'&nbsp;':c}</span>`).join('');
const fired={};
function pop(){const d=$('#deco');for(let i=0;i<24;i++){const e=document.createElement('s');e.className='cp';const a=Math.random()*6.28,r=90+Math.random()*140;e.style.cssText=`--dx:${Math.cos(a)*r}px;--dy:${Math.sin(a)*r}px;background:${dc[i%6]}`;d.appendChild(e);setTimeout(()=>e.remove(),950)}}
const lph=$('#lph');
requestAnimationFrame(()=>requestAnimationFrame(()=>{lph.style.filter='blur(0) brightness(1) saturate(1) sepia(0)'}));
setTimeout(()=>$('#pol').classList.add('dev'),1400);
let opened=false;
$('#open').onclick=()=>{
  if(opened)return;opened=true;
  bgm.volume=.8;bgm.play().catch(()=>{});
  pop();$('#loader').classList.add('shot');$('#msg').textContent='Happy Birthday! 🎉';$('#open').style.visibility='hidden';
  setTimeout(()=>{$('#loader').classList.add('done');document.body.classList.remove('loading');setTimeout(()=>burst(160),500)},900);
};
