(function(){const $=id=>document.getElementById(id),X={"CHESS BOARD": "images/gallery-09.webp", "GAME SHELF": "images/gallery-10.webp", "ARCADE GAMING FLOOR": "images/gallery-16.webp"};
const src={};document.querySelectorAll('template').forEach(t=>t.content.querySelectorAll('.game-card').forEach(c=>{src[c.querySelector('h3').textContent.trim()]=c.querySelector('img').src}));
const order=['ARCADE GAMING FLOOR','ARCADE & PUNCHING','NEON MAZE','CHESS BOARD','CONSOLE LOUNGE','AIR HOCKEY & ARCADE','SIMULATOR ZONE','GO-KART EXPERIENCE','BILLIARDS','GAME SHELF','BOWLING','MYSTERY ROOM','FOOSBALL','TABLETOP CLASSICS','RHYTHM & SKILL GAMES'];
const L=order.map(n=>({n,s:src[n]||X[n]}));const N=L.length,STEP=360/N;const ring=$('rring'),dots=$('rdots');let rot=0,target=null,hover=false,drag=false,moved=0,lastX=0,cur=-1;
L.forEach((o,i)=>{const p=document.createElement('div');p.className='rp';p.style.setProperty('--i',i);p.innerHTML='<img src="'+o.s+'" alt="'+o.n+'" draggable="false"><b>'+o.n+'</b>';p.onclick=()=>{if(moved>6)return;if(i===cur)openBox(i);else goTo(i)};ring.appendChild(p);const d=document.createElement('i');d.onclick=()=>goTo(i);dots.appendChild(d)});
const P=[...ring.children],D=[...dots.children];
function goTo(i){let a=-i*STEP;let k=Math.round((rot-a)/360);target=a+k*360}
function frontIdx(){return((Math.round(-rot/STEP)%N)+N)%N}
function sync(){const f=frontIdx();if(f!==cur){cur=f;P.forEach((p,i)=>p.classList.toggle('front',i===f));D.forEach((d,i)=>d.classList.toggle('on',i===f));$('rname').textContent=L[f].n;$('rcount').textContent=String(f+1).padStart(2,'0')+' / '+N}}
const st=$('rstage');st.addEventListener('mouseenter',()=>hover=true);st.addEventListener('mouseleave',()=>hover=false);
st.addEventListener('pointerdown',e=>{drag=true;moved=0;lastX=e.clientX;target=null;st.classList.add('drag')});addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-lastX;lastX=e.clientX;moved+=Math.abs(dx);rot+=dx*.35});addEventListener('pointerup',()=>{if(drag){drag=false;st.classList.remove('drag');setTimeout(()=>moved=0,50)}});
$('rprev').onclick=()=>goTo((cur-1+N)%N);$('rnext').onclick=()=>goTo((cur+1)%N);
let vis=false;new IntersectionObserver(en=>vis=en[0].isIntersecting,{rootMargin:'120px'}).observe($('reel3d'));let lastT='';(function loop(){requestAnimationFrame(loop);if(!vis||document.hidden||document.querySelector('.ov.show'))return;if(target!==null){rot+=(target-rot)*.12;if(Math.abs(target-rot)<.05){rot=target;target=null}}else if(!hover&&!drag&&!document.getElementById('rbox').classList.contains('show'))rot-=.12;const tr='translateZ(calc(var(--R)*-1)) rotateY('+rot.toFixed(2)+'deg)';if(tr!==lastT){ring.style.transform=tr;lastT=tr}sync()})();
const B=$('rbox');let bi=0;function openBox(i){bi=i;$('rimg').src=L[i].s;$('rimg').alt=L[i].n;$('rlc').textContent=L[i].n+'  \u00b7  '+String(i+1).padStart(2,'0')+' / '+N;B.classList.add('show');B.setAttribute('aria-hidden','false')}
function closeBox(){B.classList.remove('show');B.setAttribute('aria-hidden','true')}
$('rclose').onclick=closeBox;B.onclick=e=>{if(e.target===B)closeBox()};$('rlp').onclick=()=>openBox((bi-1+N)%N);$('rln').onclick=()=>openBox((bi+1)%N);
addEventListener('keydown',e=>{if(!B.classList.contains('show'))return;if(e.key==='Escape')closeBox();if(e.key==='ArrowLeft')openBox((bi-1+N)%N);if(e.key==='ArrowRight')openBox((bi+1)%N)})})();
