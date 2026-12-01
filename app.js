{
/* ---------- PŘEKLADY (CZ / EN) ---------- */
const T = {
  cs:{info:'Info',about:'O mně',connect:'Spojení',contact:'Kontakt',lang:'Jazyk',
    selected:'Výběr prací',browse:'← → listovat',year:'Rok',plates:'Desky',all:'Všechny projekty',fewer:'Méně sloupců',more:'Více sloupců',
    back:'Zpět',upload:'Nahrát vlastní fotku',tools:'Nástroje',toolsH:'Nástroje\nna hraní',count:'Počet',code:'Kód',play:'Hrát',playHint:'Zkus si to →',output:'Výstup: PNG · JPG · MP4',
    toolsNote:'Nástroje jsou nejpohodlnější na počítači',reply:'Odpověď',write:'Napsat',
    location:'Lokace',locationV:'Česká republika',focus:'Zaměření',focusV:'Vizuální identita, tisk, digitál',toolsRow:'Nástroje',
    graphic:'Grafika',top:'Nahoru ↑',mainImg:'Hlavní obrázek / mockup',client:'Klient',role:'Role',roleV:'Art direction, grafika',
    type:'Typ',morePhotos:'Další fotky projektu',hint:'Klik na náhled nebo šipky přepíná fotky v hlavním okně.',next:'Další projekt',
    tell:'Chci vědět víc',plateImg:'Hlavní obrázek projektu',photo:'Foto',soon:'Fotka se připravuje',close:'Zavřít',
    project:'Projekt',photos:'Fotky',sheet:'List',detail:'Detail',version:'Verze',canvas:'Plátno',tool:'Nástroj',
    prevPlate:'Předchozí deska',nextPlate:'Další deska',flip:'Otočit desku',unflip:'Otočit zpět',
    Web:'Web',Identity:'Vizuální identita',Pmu:'Přehlídka mladého umění',Instagram:'Instagram',App:'Aplikace',Book:'Kniha · ilustrace',Tool:'Nástroj',Event:'Festival · vizuál',Code:'Kreativní kód',
    t1:'Křehkost vzpomínky',t2:'Krystal',t3:'Body',t4:'X10',t5:'Datová koroze',t6:'Pokoje'},
  en:{info:'Info',about:'About',connect:'Connect',contact:'Contact',lang:'Language',
    selected:'Selected work',browse:'← → browse',year:'Year',plates:'Plates',all:'All projects',fewer:'Fewer columns',more:'More columns',
    back:'Back',upload:'Upload your photo',tools:'Tools',toolsH:'Tools\nto play with',count:'Count',code:'Code',play:'Play',playHint:'Try it →',output:'Output: PNG · JPG · MP4',
    toolsNote:'The tools work best on a computer',reply:'Reply',write:'Write',
    location:'Location',locationV:'Czech Republic',focus:'Focus',focusV:'Visual identity, print, digital',toolsRow:'Tools',
    graphic:'Graphic design',top:'Back to top ↑',mainImg:'Main image / mockup',client:'Client',role:'Role',roleV:'Art direction, graphic design',
    type:'Type',morePhotos:'More project photos',hint:'Click a thumbnail or use the arrows to switch photos.',next:'Next project',
    tell:'Tell me more',plateImg:'Main project image',photo:'Photo',soon:'Photo coming soon',close:'Close',
    project:'Project',photos:'Photos',sheet:'Sheet',detail:'Detail',version:'Version',canvas:'Canvas',tool:'Tool',
    prevPlate:'Previous plate',nextPlate:'Next plate',flip:'Flip the plate',unflip:'Flip back',
    Web:'Web',Identity:'Visual identity',Pmu:'Exhibition of Young Art',Instagram:'Instagram',App:'App',Book:'Book · illustration',Tool:'Tool',Event:'Festival · visual',Code:'Creative code',
    t1:'Fragility of Memory',t2:'Crystal',t3:'Points',t4:'X10',t5:'Data corrosion',t6:'Rooms'}
};
let L = 'cs';
try { if (localStorage.getItem('lang') === 'en') L = 'en'; } catch(e){}
const t = k => (T[L][k] ?? T.cs[k] ?? k);

/* ---------- DATA (texty zatím lorem ipsum) ---------- */
// náhled: cover/thumb = obrázek, live = živé plátno, vid = smyčka videa, nic = šedá
const P = [
  {id:'gd1-web', t:"GD1", type:'Web', size:'big', c:'#dcdcda',
   cover:'gd1-web_landing_macbook-celni.jpg', thumb:'gd1-web_landing_macbook-celni.jpg',
   imgs:['gd1-web_landing_macbook-celni.jpg','gd1-web_mobil_landing_iphone.jpg','gd1-archiv_index_macbook-celni.jpg','gd1-archiv_detail_macbook-celni.jpg']},
  {id:'late', t:'Late', type:'App', c:'#050507', live:'late', mthumb:'late_obloha_iphone.jpg',
   imgs:['late_obloha_iphone.jpg']},
  {id:'helen-keller', t:"Helen Keller", type:'Web', size:'big', c:'#1a1a1c',
   cover:'hk-ctverec.jpg', thumb:'hk-1.jpg',
   imgs:['hk-1.jpg','hk-2.jpg','hk-3.jpg','hk-4.jpg','hk-5.jpg','hk-7.jpg']},
  {id:'pokoje', t:"Pokoje '25", type:'Pmu', c:'#7a5cf0', fill:'linear-gradient(#9461ff 50%,#ff5742 50%)',
   cover:'pokoje-plakat-ctverec.jpg', thumb:'pokoje-plakat-ctverec.jpg',
   imgs:['pokoje-plakat.jpg','po-1.jpg','po-2.jpg','po-3.jpg','pokoje_instagram_iphone-1.jpg','po-4.jpg','po-5.jpg','po-6.jpg']},
  {id:'x10', t:"X10", type:'Code', size:'big', c:'#9fa0a2',
   live:'x10', cover:'x10-oblicej-cervena.jpg', thumb:'x10-oblicej-cervena.jpg',
   imgs:['x10-plakat-1.jpg','x10-plakat-2.jpg','x10-foto-1.jpg','x10-vyloha.jpg','x10-plakat-3.jpg','x10-plakat-4.jpg','x10_web_macbook-celni.jpg','x10-vstupenka.jpg','x10-program.jpg','x10-foto-2.jpg']},
  {id:'beyond-borders', t:"Beyond Borders", type:'Identity', c:'#cccdce',
   cover:'beyond-borders_ig-feed-1_vetsi.jpg', thumb:'beyond-borders_ig-feed_iphone-angled.jpg',
   imgs:['bb-1.jpg','beyond-borders_ig-feed-1_iphone.jpg','beyond-borders_ig-profil_iphone.jpg','beyond-borders_ig-feed_iphone-angled.jpg']},
  {id:'strach', t:"Strach", type:'Book', c:'#8f9093',
   cover:'strach-1.jpg', thumb:'strach-1.jpg',
   imgs:['strach-1.jpg','strach-2.jpg','strach-3.jpg','strach-4.jpg','strach-5.jpg','strach-6.jpg','strach-7.jpg']},
  {id:'krehkost', t:"Křehkost", type:'Tool', size:'big', c:'#3ba7ff',
   vid:'krystal-hd.mp4', poster:'krystal-hd-poster.jpg',
   imgs:['kr-1.jpg','kr-2.jpg','kr-3.jpg','krehkost_tool_macbook-celni.jpg','kr-5.jpg','kr-6.jpg','kr-7.jpg','kr-8.jpg']},
  {id:'direct-alpine', t:"Direct Alpine", type:'Tool', size:'big', tall:true, c:'#0d0d10',
   cover:'direct-alpine-ilustrace.jpg', thumb:'direct-alpine-ilustrace.jpg',
   imgs:['direct-alpine-ilustrace-siroka.jpg','direct-alpine_tool_macbook.jpg']}
];
const HERO = ['gd1-web','late','helen-keller','krehkost','x10','beyond-borders','pokoje'].map(id=>P.find(p=>p.id===id));
const GREYS = ['#b9babc','#8f9093','#6f7074','#a3a4a7','#cfd0d1','#7d7e81'];
const TOOLS = [
  {f:'01-fleky.html', n:'t1', k:'WebGL', o:'PNG / JPG'},
  {f:'02-krystal.html', n:'t2', k:'Three.js', o:'PNG / MP4'},
  {f:'03-body.html', n:'t3', k:'Canvas', o:'PNG'},
  {f:'04-x10.html', n:'t4', k:'Canvas', o:'PNG'},
  {f:'05-koroze.html', n:'t5', k:'Canvas', o:'PNG / JPG'}
];
const LOREM = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.';
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const img = f => 'img/' + f;
const pad2 = n => String(n).padStart(2,'0');
const mq = matchMedia('(max-width:760px)');
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;

function media(p, which, lazy){
  if (which === 'thumb' && p.mthumb) return `<img src="${img(p.mthumb)}" alt="" draggable="false" ${lazy?'loading="lazy"':''}>`;
  if (p.live) return `<canvas class="live" data-live="${p.live}"></canvas>`;
  if (p.vid) return `<video src="${img(p.vid)}" ${p.poster?`poster="${img(p.poster)}"`:''} muted loop autoplay playsinline preload="auto"></video>`;
  const f = which === 'thumb' ? (p.thumb || p.cover) : (p.cover || p.thumb);
  return f ? `<img src="${img(f)}" alt="" draggable="false" ${lazy?'loading="lazy"':''} ${p.pos?`style="object-position:${p.pos}"`:''}${p.fill?`style="object-fit:contain;background:${p.fill}"`:''}>` : '';
}

/* ---------- Late: vizuál z aplikace (Deneb) s RGB vrstvami jako v aplikaci ---------- */
const LATE_IMG = new Image(); LATE_IMG.src = 'img/late-deneb.png';
const LATE_STARS = [[.489,.164],[.586,.181],[.536,.197],[.742,.264],[.653,.267],[.292,.283],[.728,.303],[.267,.322],[.181,.408],[.731,.408],[.267,.458],[.769,.469],[.244,.503],[.311,.561],[.269,.564],[.336,.581],[.75,.589],[.297,.6],[.703,.647],[.333,.656],[.533,.656],[.603,.658],[.442,.694],[.583,.722],[.478,.758]];
let LATE_CH = null;
function lateChannels(){
  if (LATE_CH || !LATE_IMG.complete || !LATE_IMG.naturalWidth) return LATE_CH;
  const N = LATE_IMG.naturalWidth;
  LATE_CH = ['#f00','#0f0','#00f'].map(col => {
    const c = document.createElement('canvas'); c.width = c.height = N;
    const g = c.getContext('2d'); g.drawImage(LATE_IMG, 0, 0);
    g.globalCompositeOperation = 'multiply'; g.fillStyle = col; g.fillRect(0,0,N,N);
    return c;
  });
  return LATE_CH;
}
const LATE_LOGO = [[-47,'M87 0V700H171V76H526V0Z'],[572,'M33 0 252 700H349L567 0H475L424 174H176L125 0ZM298 582 197 244H403L302 582Z'],[1190,'M258 0V624H70V700H530V624H342V0Z'],[1750,'M86 0V700H523V624H170V391H493V315H170V76H523V0Z']];
function sky(cv){
  let w = 0, h = 0, dpr = 1, raf = 0, vis = false; const t0 = performance.now();
  const SP = {k:0, target:0, x:0, y:0, hover:false};
  cv.addEventListener('pointermove', e => { const b = cv.getBoundingClientRect(); SP.x = e.clientX - b.left; SP.y = e.clientY - b.top; SP.hover = true; SP.target = 1; });
  cv.addEventListener('pointerleave', () => { SP.hover = false; SP.target = 0; });
  const ctx = cv.getContext('2d');
  function fit(){ dpr = Math.min(1.5, devicePixelRatio || 1); w = cv.clientWidth; h = cv.clientHeight; cv.width = w*dpr; cv.height = h*dpr; }
  let last = 0;
  function tick(now){
    const pl = cv.closest('.plate');
    if (now - last < 33 || (pl && (+pl.dataset.i !== cur || performance.now() < movingUntil))){ raf = requestAnimationFrame(tick); return; }
    last = now; draw(now);
  }
  function draw(now){
    if (!w) fit(); if (!w) return;
    const tt = (now - t0)/1000;
    ctx.setTransform(dpr,0,0,dpr,0,0);
    ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = '#000'; ctx.fillRect(0,0,w,h);
    // swipe jako v aplikaci: myš nad obrázkem, jinak samo každých 7 s
    if (!SP.hover && !still){
      const cyc = (tt + 3) % 7;
      if (cyc < .05){ SP.x = w*(.3 + Math.random()*.4); SP.y = h*(.35 + Math.random()*.35); }
      SP.target = cyc < 1.2 ? 1 : 0;
    }
    SP.k += (SP.target - SP.k) * (SP.target > SP.k ? .22 : .12); if (Math.abs(SP.k - SP.target) < .003) SP.k = SP.target;
    const M = Math.min(w, h), pad = M*.06;
    const S = M*.87, x0 = (w - S)/2, y0 = M*.005;
    const ch = lateChannels();
    if (ch){
      ctx.globalCompositeOperation = 'lighter';
      const a = SP.k * .028; // vrstvy se rozjedou od místa dotyku: R ven, B dovnitř, G do strany
      [[1+a,0],[1,a*.55],[1-a,0]].forEach(([sc,rot],i) => {
        ctx.save(); ctx.translate(SP.x, SP.y); ctx.rotate(rot); ctx.scale(sc, sc); ctx.translate(-SP.x, -SP.y);
        ctx.drawImage(ch[i], x0, y0, S, S); ctx.restore();
      });
      ctx.globalCompositeOperation = 'source-over';
      // hvězdy občas bliknou jen v jedné barvě RGB
      if (!still) LATE_STARS.forEach(([sx,sy],i) => {
        const ph = (tt*.35 + i*.37) % 5; if (ph > .3) return;
        ctx.fillStyle = ['#ff2a2a','#2bff4a','#2a4bff'][i%3];
        ctx.beginPath(); ctx.arc(x0 + sx*S, y0 + sy*S, Math.max(1.6, S/300), 0, 7); ctx.fill();
      });
    }
    // typografie listu jako v aplikaci: nahoře LATE (písmo loga, bez teček) a datum, dole jméno, souhvězdí, čas a rok
    ctx.fillStyle = '#fff'; ctx.textBaseline = 'alphabetic';
    const hs = Math.max(8, M/36), mono = '"PP Fraktion Mono",monospace';
    const lh = hs*.72, ls = lh/700;
    ctx.save(); ctx.translate(pad - 40*ls, pad - 21*ls); ctx.scale(ls, ls);
    LATE_LOGO.forEach(([tx,d]) => { ctx.save(); ctx.translate(tx, 721); ctx.scale(1,-1); ctx.fill(new Path2D(d)); ctx.restore(); });
    ctx.restore();
    ctx.font = `400 ${hs}px ${mono}`;
    ctx.textAlign = 'left';
    const bs = M/10.5, ns = M/19;
    let yb = h - pad;
    ctx.fillText('SVĚTLO Z ROKU ~600 PŘ. N. L.', pad, yb);
    yb -= hs*1.7;
    ctx.font = `400 ${bs}px ${mono}`; ctx.fillText('~2 600 let', pad, yb);
    yb -= bs*1.05;
    ctx.font = `400 ${hs}px ${mono}`; ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fillText('α CYG · SOUHVĚZDÍ LABUTĚ', pad, yb);
    yb -= hs*1.5;
    ctx.fillStyle = '#fff'; ctx.font = `400 ${ns}px ${mono}`; ctx.fillText('DENEB', pad, yb);
    if (vis && !still) raf = requestAnimationFrame(tick);
  }
  LATE_IMG.addEventListener('load', () => draw(performance.now()));
  new ResizeObserver(() => { fit(); draw(performance.now()); }).observe(cv);
  new IntersectionObserver(en => { vis = en[0].isIntersecting; cancelAnimationFrame(raf); if (vis) raf = requestAnimationFrame(tick); }).observe(cv);
}
// X10: obličej z písmen X v červené X10, mřížka se ve smyčce zahušťuje a zase řídne
const X10_IMG = new Image(); let X10_PX = null, X10_W = 0, X10_H = 0;
X10_IMG.onload = () => { const k = Math.min(1, 700/Math.max(X10_IMG.width, X10_IMG.height)); X10_W = Math.round(X10_IMG.width*k); X10_H = Math.round(X10_IMG.height*k);
  const o = document.createElement('canvas'); o.width = X10_W; o.height = X10_H; const c = o.getContext('2d'); c.drawImage(X10_IMG, 0, 0, X10_W, X10_H); X10_PX = c.getImageData(0, 0, X10_W, X10_H).data; };
X10_IMG.src = 'img/x10-zdroj.jpg';
const X_SPRITE = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
  x.fillStyle = '#ff0101'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '400 128px "PP Fraktion Sans", sans-serif'; x.fillText('X', 64, 70); return c; })();
document.fonts && document.fonts.ready.then(() => { const x = X_SPRITE.getContext('2d'); x.clearRect(0,0,128,128); x.font = '400 128px "PP Fraktion Sans", sans-serif'; x.fillText('X', 64, 70); });
function xface(cv){
  let w = 0, h = 0, dpr = 1, raf = 0, vis = false; const t0 = performance.now(); const ctx = cv.getContext('2d');
  function fit(){ dpr = Math.min(1.5, devicePixelRatio || 1); w = cv.clientWidth; h = cv.clientHeight; cv.width = w*dpr; cv.height = h*dpr; }
  let last = 0;
  function tick(now){
    const pl = cv.closest('.plate');
    if (now - last < 33 || (pl && (+pl.dataset.i !== cur || performance.now() < movingUntil))){ raf = requestAnimationFrame(tick); return; }
    last = now; draw(now);
  }
  function draw(now){
    if (!w) fit(); if (!w) return;
    const tt = still ? 0 : (now - t0)/1000;
    ctx.setTransform(dpr,0,0,dpr,0,0); ctx.fillStyle = '#000'; ctx.fillRect(0,0,w,h);
    if (X10_PX){
      const dens = 38 + 22*Math.cos(tt*.5), cell = w/dens, base = Math.min(X10_W, X10_H*w/h), baseH = base*h/w, sx = (X10_W-base)/2, sy = (X10_H-baseH)/2;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#ff0101';
      const ox = (w/2) % cell - cell, oy = (h/2) % cell - cell;
      for (let y = oy; y < h; y += cell) for (let x = ox; x < w; x += cell){
        const cx = x + cell/2, cy = y + cell/2, ix = Math.floor(sx + cx/w*base), iy = Math.floor(sy + cy/h*baseH);
        if (ix < 0 || iy < 0 || ix >= X10_W || iy >= X10_H) continue;
        const i = (iy*X10_W + ix)*4, br = (X10_PX[i] + X10_PX[i+1] + X10_PX[i+2])/765;
        const s = cell*1.4*br; if (s < .6) continue;
        const z = s*2; ctx.drawImage(X_SPRITE, cx - z/2, cy - z/2, z, z);
      }
    }
    if (vis && !still) raf = requestAnimationFrame(tick);
  }
  X10_IMG.addEventListener('load', () => setTimeout(() => draw(performance.now())));
  new ResizeObserver(() => { fit(); draw(performance.now()); }).observe(cv);
  new IntersectionObserver(en => { vis = en[0].isIntersecting; cancelAnimationFrame(raf); if (vis) raf = requestAnimationFrame(tick); }).observe(cv);
}
function initLive(root){ root.querySelectorAll('canvas.live:not([data-on])').forEach(cv => { cv.dataset.on = 1; (cv.dataset.live === 'x10' ? xface : sky)(cv); }); }

/* ---------- STATICKÉ TEXTY ---------- */
function applyLang(){
  document.documentElement.lang = L;
  document.querySelectorAll('[data-i18n]').forEach(el => el.textContent = t(el.dataset.i18n));
  document.querySelectorAll('[data-i18n-aria]').forEach(el => el.setAttribute('aria-label', t(el.dataset.i18nAria)));
  document.querySelectorAll('.lang button').forEach(b => b.classList.toggle('on', b.dataset.lang === L));
}

/* ---------- NAVIGACE ---------- */
const nav = $('#nav'), about = $('#about'), aboutBtn = $('#aboutBtn');
function setAbout(open){
  if (open){ about.classList.remove('closing'); about.hidden = false; }
  else if (!about.hidden){
    about.classList.add('closing');
    setTimeout(() => { if (about.classList.contains('closing')){ about.hidden = true; about.classList.remove('closing'); } }, still ? 0 : 420);
  }
  nav.classList.toggle('open', open); aboutBtn.setAttribute('aria-expanded', open);
}
aboutBtn.addEventListener('click', () => setAbout(!nav.classList.contains('open')));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) setAbout(false); });
$('#contactBtn').addEventListener('click', () => { setAbout(false); goHome(() => $('#kontakt').scrollIntoView()); });
$('#toTop').addEventListener('click', () => scrollTo({top:0}));
document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => {
  L = b.dataset.lang; try { localStorage.setItem('lang', L); } catch(e){}
  renderAll();
}));
document.querySelectorAll('[data-noop]').forEach(a => a.addEventListener('click', e => e.preventDefault()));
document.querySelectorAll('[data-home]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); setAbout(false); goHome(() => scrollTo({top:0, behavior: still ? 'auto' : 'smooth'})); }));
addEventListener('scroll', () => { const on = nav.classList.contains('scrolled'); if (!on && scrollY > 60) nav.classList.add('scrolled'); else if (on && scrollY < 20) nav.classList.remove('scrolled'); }, {passive:true});

/* ---------- HERO: desky ---------- */
const stage = $('#stage'), rig = $('#rig');
let cur = 0, state = 0, plates = [], dots = [], movingUntil = 0; // state: 0 klid, 1 vysunutá, 2 otočená
function renderHero(){
  rig.innerHTML = HERO.map((p,i) => `
  <div class="plate" data-i="${i}" style="--c:${p.c||'#9a9b9e'}" role="button" tabindex="-1" aria-label="${esc(p.t)}">
    <div class="face front">
      ${media(p, 'cover', i>2 && i<HERO.length-2)}
      <button class="p-ui p-x" data-a="close" aria-label="${t('close')}"><svg viewBox="0 0 10 10" width="9" height="9" aria-hidden="true"><path d="M1 1L9 9M9 1L1 9" stroke="currentColor" stroke-width="1.2"/></svg></button>
      <button class="p-ui p-go" data-a="flip" aria-label="${t('flip')}">→</button>
    </div>
    <div class="face back">
      <div class="meta light"><span class="grow">${t('project')}</span><span>${esc(t(p.type))}</span><span>${pad2(i+1)}</span></div>
      <div class="back-in">
        <button class="p-ui p-x" data-a="close" aria-label="${t('close')}"><svg viewBox="0 0 10 10" width="9" height="9" aria-hidden="true"><path d="M1 1L9 9M9 1L1 9" stroke="currentColor" stroke-width="1.2"/></svg></button>
        <h3>${esc(p.t)}</h3>
        <p>${LOREM}</p>
        <dl class="rows"><div><dt>${t('client')}</dt><dd>Lorem studio</dd></div><div><dt>${t('role')}</dt><dd>${t('roleV')}</dd></div></dl>
        <a class="more" href="#${p.id}" data-a="open">${t('tell')}<span>→</span></a>
        <button class="p-ui p-go" data-a="unflip" aria-label="${t('unflip')}">←</button>
      </div>
    </div>
    <i class="e l"></i><i class="e r"></i><i class="e t"></i><i class="e b"></i>
  </div>`).join('');
  plates = [...rig.children];
  $('#dots').innerHTML = HERO.map(() => '<i></i>').join('');
  dots = [...$('#dots').children];
  initLive(rig);
  size();
}
function size(){
  if (mq.matches){
    const pw = Math.min(330, innerWidth - 56), ph = Math.round(pw*.6);
    rig.style.cssText = `--pw:${pw}px;--ph:${ph}px;--t:6px`;
    stage.style.setProperty('--ph', ph+'px'); stage.style.removeProperty('--k');
  } else {
    const k = Math.min(1, stage.clientWidth/1160);
    rig.style.cssText = `--pw:400px;--ph:400px;--t:8px;transform:scale(${k})`;
    stage.style.setProperty('--k', Math.max(k,.55));
  }
  layout();
}
let pos = 0, tgt = 0, sv = 0, fv = 0, raf3 = 0;
function plateTf(d, m, ph){
  const a = Math.abs(d), s = Math.sign(d) || 0, k = Math.min(a, 1);
  if (m){
    const z0 = 30 + 70*sv;
    const y = a < 1 ? (ph/2 + 14)*a : ph/2 + 14 + 30*(a-1);
    const z = a < 1 ? z0 + (-70 - z0)*a : -40 - 30*a;
    return `translate3d(0,${(s*y).toFixed(2)}px,${z.toFixed(2)}px) rotateX(${(-s*60*k).toFixed(2)}deg) rotateY(${(fv*(1-k)).toFixed(2)}deg)`;
  }
  const z0 = 80 + 70*sv;
  const x = a < 1 ? 250*a : 250 + 90*(a-1);
  const z = a < 1 ? z0 + (-150 - z0)*a : -120 - 30*a;
  return `translate3d(${(s*x).toFixed(2)}px,0,${z.toFixed(2)}px) rotateY(${(-s*68*k + fv*(1-k)).toFixed(2)}deg)`;
}
function frame3(){
  const n = HERO.length, m = mq.matches, ph = parseFloat(rig.style.getPropertyValue('--ph')) || 200;
  const ts = state > 0 ? 1 : 0, tf = state === 2 ? 180 : 0, f = still ? 1 : .14;
  pos += (tgt - pos)*f; sv += (ts - sv)*f; fv += (tf - fv)*f;
  const done = Math.abs(tgt - pos) < .001 && Math.abs(ts - sv) < .002 && Math.abs(tf - fv) < .05;
  if (done){ pos = tgt; sv = ts; fv = tf; }
  plates.forEach((el,i) => {
    let d = ((i - pos) % n + n) % n; if (d > n/2) d -= n;
    const a = Math.abs(d);
    el.style.transform = plateTf(d, m, ph);
    const hide = a > 3.25;
    if (el._h !== hide){ el._h = hide; el.style.visibility = hide ? 'hidden' : ''; }
  });
  raf3 = done ? 0 : requestAnimationFrame(frame3);
  if (done){ movingUntil = 0; hoverCheck(); }
}
function layout(){
  const n = HERO.length;
  plates.forEach((el,i) => {
    let d = ((i - cur) % n + n) % n; if (d > n/2) d -= n;
    const a = Math.abs(d);
    el.classList.toggle('act', d === 0);
    const v = el.querySelector('video'); if (v){ if (d === 0) { const p = v.play(); if (p) p.catch(()=>{}); } else v.pause(); }
    el.classList.toggle('out', d === 0 && state === 1);
    el.classList.toggle('far', a === 3);
    el.setAttribute('aria-hidden', a > 0 ? 'true' : 'false');
  });
  stage.classList.toggle('busy', state > 0);
  const p = HERO[cur];
  $('#capTitle').textContent = p.t;
  $('#capTags').textContent = t(p.type);
  document.querySelectorAll('.heroIdx').forEach(e => e.textContent = pad2(cur+1) + ' / ' + pad2(HERO.length));
  $('#heroName').textContent = p.t; $('#heroType').textContent = t(p.type);
  if (!raf3) raf3 = requestAnimationFrame(frame3);
}
function go(step){ stage.classList.remove('hov'); tgt += step; cur = ((Math.round(tgt) % HERO.length) + HERO.length) % HERO.length; state = 0; movingUntil = performance.now() + 100000; layout(); }
$('#prev').addEventListener('click', () => go(-1));
$('#next').addEventListener('click', () => go(1));
stage.addEventListener('keydown', e => {
  if (['ArrowLeft','ArrowUp'].includes(e.key)){ e.preventDefault(); go(-1); }
  if (['ArrowRight','ArrowDown'].includes(e.key)){ e.preventDefault(); go(1); }
  if (e.key === 'Enter'){ if (state === 0) state = 1; else if (state === 1) state = 2; layout(); }
  if (e.key === 'Escape'){ state = 0; layout(); }
});
let moved = false;
rig.addEventListener('click', e => {
  if (moved) return;
  const act = e.target.closest('[data-a]');
  const el = e.target.closest('.plate'); if (!el) return;
  const i = +el.dataset.i;
  if (act){
    e.preventDefault(); e.stopPropagation();
    const a = act.dataset.a;
    if (a === 'close') state = 0;
    if (a === 'flip') state = 2;
    if (a === 'unflip') state = 1;
    if (a === 'open') return openProject(HERO[cur].id, true);
    return layout();
  }
  if (i !== cur){ let d = i - cur, n = HERO.length; if (d > n/2) d -= n; if (d < -n/2) d += n; return go(d); }
  if (state === 0){ state = 1; layout(); }
  else if (state === 1){ state = 2; layout(); }
});
// swipe (kolečko vždy posouvá stránku – nezachytáváme)
let sx = 0, sy = 0, down = false;
stage.addEventListener('pointerdown', e => { down = true; moved = false; sx = e.clientX; sy = e.clientY; });
stage.addEventListener('pointermove', e => { if (down && Math.hypot(e.clientX-sx, e.clientY-sy) > 10) moved = true; });
stage.addEventListener('pointerup', e => {
  if (!down) return; down = false;
  const dx = e.clientX - sx, dy = e.clientY - sy;
  if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
  setTimeout(() => moved = false, 0);
});
let hx = -1, hy = -1;
function hoverCheck(){
  const el = hx < 0 ? null : document.elementFromPoint(hx, hy);
  const pl = el && el.closest && el.closest('.plate');
  stage.classList.toggle('hov', !!(pl && pl.classList.contains('act')));
}
stage.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; hx = e.clientX; hy = e.clientY; hoverCheck(); });
stage.addEventListener('pointerleave', () => { hx = hy = -1; stage.classList.remove('hov'); });
stage.addEventListener('pointercancel', () => { down = false; moved = false; });

/* ---------- MOZAIKA ---------- */
const mosaic = $('#mosaic');
function renderMosaic(){
  mosaic.innerHTML = P.map((p,i) => {
    const has = p.live || p.vid || p.thumb || p.cover;
    const cls = ['card', p.size === 'big' ? 'wide' : '', p.tall ? 'tall' : '', has ? '' : 'empty'].join(' ');
    return `<a class="${cls}" href="#${p.id}" data-id="${p.id}" style="--g:${GREYS[i%GREYS.length]}">
      <i class="x"></i>
      <div class="ph" data-soon="${t('soon')}">${media(p, 'thumb', true)}</div>
      <div class="cf"><span class="cn">${esc(p.t)}</span><span class="ct">${esc(t(p.type))}</span></div>
    </a>`;
  }).join('');
  initLive(mosaic);
}
mosaic.addEventListener('click', e => { const c = e.target.closest('.card'); if (!c) return; e.preventDefault(); openProject(c.dataset.id, true); });
let dens = 2;
function setDens(v){
  dens = Math.max(1, Math.min(3, v)); mosaic.dataset.d = dens;
  $('#densMinus').disabled = dens === 3; $('#densPlus').disabled = dens === 1;
}
$('#densMinus').addEventListener('click', () => setDens(dens + 1));
$('#densPlus').addEventListener('click', () => setDens(dens - 1));
setDens(2);

/* ---------- NÁSTROJE ---------- */
const frame = $('#toolFrame'); let tool = 0;
function renderTools(){
  $('#toolList').innerHTML = TOOLS.map((x,i) => `<li data-i="${i}"><button>${esc(t(x.n))}<span class="dot"></span><span class="go">↗</span></button></li>`).join('');
  setTool(tool, false);
}
function setTool(i, load){
  tool = i;
  document.querySelectorAll('#toolList li').forEach((li,j) => li.classList.toggle('on', j === i));
  const x = TOOLS[i];
  if (load){ const src = 'nastroje/' + x.f + '?preview'; if (!frame.src.endsWith(src)) frame.src = src; }
}
$('#toolList').addEventListener('click', e => {
  const li = e.target.closest('li'); if (!li) return;
  const i = +li.dataset.i;
  if (mq.matches){ openOver(i); return; }
  setTool(i, true);
});
new IntersectionObserver((en, ob) => { if (en[0].isIntersecting){ setTool(tool, true); ob.disconnect(); } }, {rootMargin:'300px'}).observe($('#tools'));
const over = $('#toolOver');
function openOver(i){
  $('#toolOverName').textContent = t(TOOLS[i].n);
  $('#toolOverFrame').src = 'nastroje/' + TOOLS[i].f + (mq.matches ? '' : '?fit');
  over.hidden = false; document.body.style.overflow = 'hidden';
}
function closeOver(){
  if (over.hidden) return;
  over.classList.add('closing');
  setTimeout(() => { over.hidden = true; over.classList.remove('closing'); $('#toolOverFrame').src = 'about:blank'; document.body.style.overflow = ''; }, still ? 0 : 380);
}
let lastOpen = 0;
function tryOpen(e){ const now = Date.now(); if (now - lastOpen < 600) return; lastOpen = now; if (e) e.preventDefault(); try { openOver(tool); } catch(err){ console.error(err); } }
$('#winOpen').addEventListener('click', tryOpen);
$('#winOpen').addEventListener('touchend', tryOpen);
document.addEventListener('click', e => { if (e.target.closest && e.target.closest('.win') && over.hidden) tryOpen(e); }, true);
$('#toolOverClose').addEventListener('click', closeOver);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeOver(); });
$('#toolOverUp').addEventListener('click', () => { try { $('#toolOverFrame').contentDocument.querySelector('input[type=file]').click(); } catch(e){} });

/* ---------- DETAIL ---------- */
const home = $('#home'), detail = $('#detail');
let gal = [], gi = 0, homeY = 0, curP = null;
function renderDetail(p){
  curP = p;
  const i = P.indexOf(p);
  $('#dTitle').textContent = p.t;
  $('#dType').textContent = t(p.type);
  $('#dMeta').innerHTML = `<span class="w1">${esc(p.t)}</span><span>${t('project')}</span><span>${pad2(i+1)}</span><span class="w2">${esc(t(p.type))}</span><span>RGB</span><span>A</span><span class="grow">${t('sheet')}</span>`;
  $('#dMeta2').innerHTML = `<span class="w1">${t('type')}</span><span>${esc(t(p.type))}</span><span>${t('photos')}</span><span>${pad2(p.imgs.length)}</span><span class="w2">Lorem</span><span class="grow">${t('detail')}</span>`;
  gal = p.imgs.slice();
  const slots = gal.length;
  $('#thumbs').innerHTML = Array.from({length:slots}, (_,k) => gal[k]
    ? `<button data-k="${k}" aria-label="${t('photo')} ${k+1}"><img src="${img(gal[k])}" alt="" loading="lazy"></button>`
    : `<button disabled style="--g:${GREYS[k%GREYS.length]}" aria-label="${t('soon')}"></button>`).join('');
  const nx = P[(i+1) % P.length];
  $('#nextP').href = '#' + nx.id; $('#nextP').dataset.id = nx.id;
  showGal(gi, true);
}
function showGal(k, now){
  const n = Math.max(gal.length, 1);
  gi = (k + n) % n;
  const im = $('#galImg');
  $('#galN').textContent = `${t('photo')} ${gi+1} / ${gal.length}`;
  document.querySelectorAll('#thumbs button').forEach((b,j) => b.classList.toggle('on', j === gi));
  if (!gal.length){ im.removeAttribute('src'); im.style.visibility = 'hidden'; return; }
  im.style.visibility = '';
  im.addEventListener('load', () => { if (im.naturalWidth) $('.gal-main').style.setProperty('--ar', im.naturalWidth + '/' + im.naturalHeight); }, {once:true});
  if (now){ im.src = img(gal[gi]); return; }
  im.classList.add('fade');
  setTimeout(() => { im.src = img(gal[gi]); im.onload = () => im.classList.remove('fade'); }, 180);
}
$('#galPrev').addEventListener('click', () => showGal(gi - 1));
$('#galNext').addEventListener('click', () => showGal(gi + 1));
$('#thumbs').addEventListener('click', e => { const b = e.target.closest('button[data-k]'); if (b) showGal(+b.dataset.k); });
$('#nextP').addEventListener('click', e => { e.preventDefault(); openProject(e.currentTarget.dataset.id, true); });
let gx = 0;
$('#galMain').addEventListener('pointerdown', e => gx = e.clientX);
$('#galMain').addEventListener('pointerup', e => { const dx = e.clientX - gx; if (Math.abs(dx) > 40) showGal(gi + (dx < 0 ? 1 : -1)); });
document.addEventListener('keydown', e => {
  if (detail.hidden) return;
  if (e.key === 'ArrowLeft') showGal(gi - 1);
  if (e.key === 'ArrowRight') showGal(gi + 1);
  if (e.key === 'Escape') goHome();
});

function swap(fn){
  if (document.startViewTransition && !still) document.startViewTransition(fn);
  else fn();
}
function openProject(id, push){
  const p = P.find(x => x.id === id); if (!p) return;
  if (detail.hidden) homeY = scrollY;
  const act = rig.querySelector('.plate.act .face.' + (state === 2 ? 'back' : 'front'));
  if (act && HERO[cur].id === id){ act.style.viewTransitionName = 'sheet'; $('#dSheet').style.viewTransitionName = 'none'; }
  swap(() => {
    if (act) act.style.viewTransitionName = '';
    $('#dSheet').style.viewTransitionName = 'sheet';
    setAbout(false);
    gi = 0; renderDetail(p);
    home.hidden = true; detail.hidden = false; document.documentElement.classList.add('no-scroll');
    scrollTo({top:0, behavior:'instant'});
  });
  if (push && location.hash !== '#' + id) history.pushState(null, '', '#' + id);
  document.title = p.t + ' — Anna Miřátská';
}
function goHome(after){
  if (location.hash) history.pushState(null, '', location.pathname + location.search);
  if (detail.hidden){ after && after(); return; }
  swap(() => {
    detail.hidden = true; home.hidden = false; document.documentElement.classList.remove('no-scroll'); state = 0; layout();
    scrollTo({top: after ? scrollY : homeY, behavior:'instant'});
  });
  document.title = 'Anna Miřátská — portfolio';
  if (after) setTimeout(after, 60);
}
function route(){
  const id = location.hash.slice(1);
  if (id && P.some(p => p.id === id)) openProject(id, false);
  else if (!detail.hidden){ detail.hidden = true; home.hidden = false; document.documentElement.classList.remove('no-scroll'); scrollTo({top:homeY, behavior:'instant'}); }
}
addEventListener('popstate', route);
addEventListener('hashchange', route);

/* ---------- start ---------- */
function renderAll(){
  applyLang(); renderHero(); renderMosaic(); renderTools();
  if (curP && !detail.hidden) renderDetail(curP);
}
new ResizeObserver(size).observe(stage);
mq.addEventListener('change', size);
renderAll();
route();
}

/* kolečko myši / trackpad nad sekcí s deskami přepíná projekty */
(() => {
  let acc = 0, lock = 0, tAcc = 0;
  addEventListener('wheel', e => {
    if (mq.matches || !e.target.closest || !e.target.closest('.hero')) return;
    let d = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    if (e.deltaMode === 1) d *= 30;
    if ((d > 0 && cur === HERO.length - 1) || (d < 0 && cur === 0)) return;
    e.preventDefault();
    const now = performance.now();
    if (now - tAcc > 250) acc = 0; tAcc = now;
    if (now < lock) return;
    acc += d;
    if (Math.abs(acc) > 20){ go(acc > 0 ? 1 : -1); acc = 0; lock = now + 450; }
  }, {passive:false});
})();
/* video: v Safari spustit ručně, bez tlačítka play */
function kickVideos(root){ (root || document).querySelectorAll('video').forEach(v => { v.muted = true; v.playsInline = true; v.removeAttribute('controls'); const p = v.play(); if (p && p.catch) p.catch(() => {}); }); }
document.addEventListener('DOMContentLoaded', () => kickVideos());
setTimeout(() => kickVideos(), 300);
['click','touchstart','scroll','keydown'].forEach(ev => addEventListener(ev, () => kickVideos(), {once:true, passive:true}));
new MutationObserver(() => kickVideos()).observe(document.body, {childList:true, subtree:true});

