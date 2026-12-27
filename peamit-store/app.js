/* Peamit Store · Punto de venta (muestra con datos de ejemplo) */
(() => {
'use strict';

/* ================= DATOS ================= */
const SUCS = { matriz: { id:'matriz', name:'Matriz', short:'Matriz', dot:'m', pref:'M', addr:'Naucalpan, Edo. Méx.' },
               suc2:   { id:'suc2',   name:'Sucursal 2', short:'Suc. 2', dot:'s', pref:'S', addr:'Naucalpan, Edo. Méx.' } };

const CASHIERS = [
  { id:'letty', name:'Letty', role:'Las 2 sucursales', pin:'1111', color:'#0f3d2e', home:'matriz' },
  { id:'karla', name:'Karla', role:'Matriz',   pin:'2222', color:'#b57d49', home:'matriz' },
  { id:'diego', name:'Diego', role:'Sucursal 2', pin:'3333', color:'#4b5e8a', home:'suc2' },
];

const CATS = [
  { id:'vasos',    name:'Vasos con tapa', img:'vaso-12' },
  { id:'toppers',  name:'Toppers',        img:'topper-500' },
  { id:'bolsas',   name:'Bolsas',         img:'bolsa-kraft' },
  { id:'charolas', name:'Charolas de aluminio', img:'charola-media' },
  { id:'platos',   name:'Platos',         img:'plato-9' },
  { id:'cubiertos',name:'Cubiertos',      img:'cubiertos-madera' },
  { id:'moldes',   name:'Moldes',         img:'molde-silicon' },
];

// [id, cat, nombre, presentación, precio, img, stockMatriz, stockSuc2, mínimo, popularidad]
const RAW = [
  ['v12','vasos','Vaso transparente 12 oz con tapa domo','Paquete de 50',95,'vaso-12',64,41,15,9],
  ['v16','vasos','Vaso transparente 16 oz con tapa plana','Paquete de 50',112,'vaso-16',14,52,12,10],
  ['vt12','vasos','Vaso térmico de papel 12 oz con tapa','Paquete de 50',149,'vaso-termico',38,27,10,7],
  ['vt10','vasos','Vaso térmico 10 oz con tapa negra','Paquete de 25',89,'vaso-termico-10',29,18,8,5],
  ['t500','toppers','Topper rectangular 500 ml con tapa','Paquete de 25',119,'topper-500',47,36,12,9],
  ['t3d','toppers','Topper de 3 divisiones con tapa','Paquete de 25',189,'topper-3div',22,9,8,7],
  ['t1l','toppers','Topper 1 L negro para microondas','Paquete de 25',165,'topper-1l',31,24,10,6],
  ['ck','toppers','Contenedor kraft para llevar','Paquete de 50',249,'contenedor-kraft',19,14,6,6],
  ['cj','toppers','Caja kraft con asa (comida china)','Paquete de 50',199,'caja-kraft',12,15,5,3],
  ['bk','bolsas','Bolsa kraft con asa mediana','Paquete de 50',219,'bolsa-kraft',26,20,8,6],
  ['be','bolsas','Bolsa de papel estraza #10','Paquete de 100',78,'bolsa-estraza',58,44,15,6],
  ['cm','charolas','Charola de aluminio 1/2 con tapa','Paquete de 10',159,'charola-media',33,25,10,8],
  ['cc','charolas','Charola de aluminio 1/4','Paquete de 25',175,'charola-cuarto',21,17,8,6],
  ['cg','charolas','Charola de aluminio para pierna o pavo','Pieza',59,'charola-grande',9,26,10,8],
  ['ch','charolas','Charola de aluminio para horneado','Paquete de 10',139,'charola-horneado',24,19,8,4],
  ['p9','platos','Plato redondo 9"','Paquete de 50',69,'plato-9',72,55,20,8],
  ['p6','platos','Plato pastelero 6"','Paquete de 50',45,'plato-pastelero',63,48,15,7],
  ['p3','platos','Plato de 3 divisiones','Paquete de 25',72,'plato-3div',27,21,10,5],
  ['tn','cubiertos','Tenedor desechable','Paquete de 100',48,'tenedor',85,66,20,8],
  ['cu','cubiertos','Cuchara de madera','Paquete de 100',96,'cuchara',34,7,10,6],
  ['cmd','cubiertos','Juego de cubiertos de madera','Paquete de 50',129,'cubiertos-madera',23,18,8,4],
  ['ms','moldes','Molde de silicón para mantecadas','Pieza',89,'molde-silicon',16,11,5,4],
  ['ca','moldes','Capacillos para cupcake #72','Paquete de 500',55,'capacillos',41,6,10,6],
  ['mp','moldes','Molde de aluminio para pastel 10"','Paquete de 5',69,'molde-pastel',28,22,8,5],
  ['mg','moldes','Molde de silicón para gelatina','Pieza',39,'molde-gelatina',19,14,6,3],
];

function ean13(n){ // n: 12 dígitos
  let s=0; for(let i=0;i<12;i++) s+= (+n[i])*(i%2?3:1);
  return n + ((10 - s%10)%10);
}
const PRODUCTS = RAW.map((r,i)=>({ id:r[0], cat:r[1], name:r[2], pres:r[3], price:r[4], img:'img/'+r[5]+'.jpg',
  s0:{matriz:r[6], suc2:r[7]}, min:r[8], pop:r[9], code: ean13('7501234' + String(10230+i*7).padStart(5,'0')) }));
const P = Object.fromEntries(PRODUCTS.map(p=>[p.id,p]));
const BY_CODE = Object.fromEntries(PRODUCTS.map(p=>[p.code,p]));

const CLIENTS0 = [
  { id:'c1', name:'Taquería Los Compadres', giro:'Taquería', likes:['v16','p9','tn','be'], suc:'matriz' },
  { id:'c2', name:'Fonda Doña Mary', giro:'Fonda', likes:['t500','t3d','cu','bk'], suc:'matriz' },
  { id:'c3', name:'Pastelería La Espiga', giro:'Pastelería', likes:['ca','mp','ms','p6'], suc:'suc2' },
  { id:'c4', name:'Banquetes Rosales', giro:'Banquetes', likes:['cm','cg','cmd','p3'], suc:'suc2' },
  { id:'c5', name:'Café El Molino', giro:'Cafetería', likes:['vt12','vt10','be','cu'], suc:'matriz' },
  { id:'c6', name:'Cocina Económica Lupita', giro:'Cocina económica', likes:['t1l','ck','tn','bk'], suc:'suc2' },
];

/* ================= RELOJ DE MUESTRA =================
   La muestra siempre se ve a media tarde (1:40 p.m.) del día de hoy, y el reloj avanza en tiempo real desde ahí. */
const DEMO_T0 = (()=>{ const d=new Date(); d.setHours(13,40,0,0); return d.getTime(); })();
const REAL_T0 = Date.now();
const nowMs = () => DEMO_T0 + (Date.now()-REAL_T0);

/* ================= UTILIDADES ================= */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const fmt = new Intl.NumberFormat('es-MX',{style:'currency',currency:'MXN'});
const money = v => fmt.format(v);
const money0 = v => '$' + Math.round(v).toLocaleString('es-MX');
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sleep = ms => new Promise(r=>setTimeout(r,ms));
function rng(seed){ return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const dayKey = d => d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
const startOfDay = d => { const x=new Date(d); x.setHours(0,0,0,0); return x; };
const hhmm = ts => new Date(ts).toLocaleTimeString('es-MX',{hour:'numeric',minute:'2-digit'});
const dmy = ts => new Date(ts).toLocaleDateString('es-MX',{day:'numeric',month:'short'});
const initials = n => n.split(' ').filter(w=>w.length>2||/^[A-Z]/.test(w)).slice(0,2).map(w=>w[0]).join('').toUpperCase();

/* ================= ESTADO ================= */
const KEY = 'peamit-pdv-v2';
let S;

function seedState(){
  const r = rng(20261226);
  const now = new Date(nowMs());
  const stock = { matriz:{}, suc2:{} };
  const min = {};
  PRODUCTS.forEach(p=>{ stock.matriz[p.id]=p.s0.matriz; stock.suc2[p.id]=p.s0.suc2; min[p.id]=p.min; });
  const sales = [];
  const weighted = []; PRODUCTS.forEach(p=>{ for(let i=0;i<p.pop;i++) weighted.push(p.id); });
  const hourW = [0,0,0,0,0,0,0,0,0,3,6,8,9,8,7,8,9,8,6,4,2];
  const hourPick = () => { const tot = hourW.reduce((a,b)=>a+b,0); let x=r()*tot; for(let h=0;h<hourW.length;h++){ x-=hourW[h]; if(x<=0) return h; } return 13; };
  const counters = { matriz:1000, suc2:600 };
  const cutoff = now;
  for(let d=60; d>=0; d--){
    const day = startOfDay(now); day.setDate(day.getDate()-d);
    const dow = day.getDay();
    for(const suc of ['matriz','suc2']){
      let n = suc==='matriz' ? 30 : 22;
      n = Math.round(n * (0.94 + r()*0.12) * (1 + (60-d)*0.005) * (d===0?1.12:1));
      const list=[];
      for(let k=0;k<n;k++){
        const h = hourPick(); const ts = new Date(day); ts.setHours(h, Math.floor(r()*60), Math.floor(r()*60));
        if(d===0 && ts > cutoff) continue;
        list.push(ts.getTime());
      }
      list.sort((a,b)=>a-b);
      for(const ts of list){
        const client = r()<0.12 ? CLIENTS0[Math.floor(r()*CLIENTS0.length)] : null;
        const items=[]; const nItems = 1 + Math.floor(r()*r()*4);
        for(let i=0;i<nItems;i++){
          const id = client && r()<0.7 ? client.likes[Math.floor(r()*client.likes.length)] : weighted[Math.floor(r()*weighted.length)];
          const ex = items.find(x=>x.id===id); const q = 1 + Math.floor(r()*r()*(client?5:3));
          if(ex) ex.qty+=q; else items.push({id, qty:q, price:P[id].price});
        }
        const total = items.reduce((a,b)=>a+b.qty*b.price,0);
        const mr = r(); const method = mr<0.6?'efectivo':mr<0.85?'tarjeta':'transferencia';
        const cashier = suc==='matriz' ? (r()<0.78?'karla':'letty') : (r()<0.85?'diego':'letty');
        sales.push({ id: SUCS[suc].pref+'-'+(++counters[suc]), ts, suc, cashier, items, total, method, client: client?client.id:null });
      }
    }
  }
  // turno de hoy: caja abierta a las 9:00
  const open = startOfDay(now); open.setHours(9,0,0,0);
  return { stock, min, sales, counters, clients: CLIENTS0.map(c=>({...c})),
    caja: { matriz:{ fondo:1000, openedAt: open.getTime(), closings:[] }, suc2:{ fondo:800, openedAt: open.getTime(), closings:[] } },
    moves: [], suc:'matriz', cashier:null, seededAt: now.getTime() };
}
function load(){
  try { const s = JSON.parse(localStorage.getItem(KEY)); if(s && s.seededAt && dayKey(new Date(s.seededAt))===dayKey(new Date(nowMs()))) return s; } catch(e){}
  return seedState();
}
function save(){ try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){} }
S = load();

let cart = []; // {id, qty}
let cartClient = null;
let view = 'vender';
let cat = 'all';
let invFilter = 'all';
let repPeriod = 'hoy', repSuc = 'ambas';
let touring = false;

/* ================= SONIDO ================= */
let actx;
function beep(f=1850, d=0.08, v=0.08){
  try{ actx = actx || new (window.AudioContext||window.webkitAudioContext)(); const o=actx.createOscillator(), g=actx.createGain();
    o.type='square'; o.frequency.value=f; g.gain.value=v; o.connect(g); g.connect(actx.destination); o.start(); g.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime+d); o.stop(actx.currentTime+d+0.02);}catch(e){}
}

/* ================= EAN-13 SVG ================= */
const L=['0001101','0011001','0010011','0111101','0100011','0110001','0101111','0111011','0110111','0001011'];
const G=['0100111','0110011','0011011','0100001','0011101','0111001','0000101','0010001','0001001','0010111'];
const PAR=['LLLLLL','LLGLGG','LLGGLG','LLGGGL','LGLLGG','LGGLLG','LGGGLL','LGLGLG','LGLGGL','LGGLGL'];
function barcodeSVG(code){
  const d=code.split('').map(Number); let bits='101';
  for(let i=1;i<=6;i++) bits += (PAR[d[0]][i-1]==='L'?L:G)[d[i]];
  bits+='01010'; for(let i=7;i<=12;i++) bits += L[d[i]].split('').map(b=>b==='1'?'0':'1').join(''); bits+='101';
  let x=0, rects='';
  for(const b of bits){ if(b==='1') rects+=`<rect x="${x}" y="0" width="1" height="50"/>`; x++; }
  return `<svg viewBox="0 0 ${bits.length} 50" preserveAspectRatio="none" fill="#111">${rects}</svg>`;
}

/* ================= NAVEGACIÓN ================= */
const ICONS = {
  vender:'<svg viewBox="0 0 24 24"><path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M7 8v8M10 8v8M13 8v8M17 8v8"/></svg>',
  inventario:'<svg viewBox="0 0 24 24"><path d="M21 8 12 3 3 8v8l9 5 9-5V8Z"/><path d="m3 8 9 5 9-5M12 13v8"/></svg>',
  corte:'<svg viewBox="0 0 24 24"><rect x="2" y="6" width="20" height="13" rx="2"/><circle cx="12" cy="12.5" r="2.5"/><path d="M6 9.5v.01M18 15.5v.01"/></svg>',
  reportes:'<svg viewBox="0 0 24 24"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
  clientes:'<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"/></svg>',
};
const VIEWS = [['vender','Vender'],['inventario','Inventario'],['corte','Corte de caja'],['reportes','Reportes'],['clientes','Clientes']];
function navHTML(mobile){
  return VIEWS.map(([id,label])=>`<button class="nav-it${id===view?' on':''}" data-view="${id}">${ICONS[id]}<span>${mobile && id==='corte'?'Corte':label}</span>${id==='inventario'?'<span class="nb" data-lowbadge hidden></span>':''}</button>`).join('');
}
function renderNav(){
  $('#sideNav').innerHTML = navHTML(false);
  $('#bottomNav').innerHTML = navHTML(true);
  $$('[data-view]').forEach(b=>b.onclick=()=>go(b.dataset.view));
  updateBadges();
}
function go(v){
  view = v;
  $$('.view').forEach(x=>x.classList.toggle('on', x.id==='v-'+v));
  $$('[data-view]').forEach(b=>b.classList.toggle('on', b.dataset.view===v));
  closeCart();
  if(v==='vender') renderSell();
  if(v==='inventario'){ renderInv(); gMark('inv'); }
  if(v==='corte') renderCorte();
  if(v==='reportes'){ renderReports(); gMark('rep'); }
  if(v==='clientes') renderClients();
  window.scrollTo({top:0, behavior: touring?'auto':'smooth'});
}

function show(screen){
  $$('.screen').forEach(s=>s.classList.toggle('is-active', s.id===screen));
  window.scrollTo(0,0);
}

/* ================= SUCURSAL / TOPBAR ================= */
function renderSuc(){
  const el = $('#sucSwitch');
  el.innerHTML = '<span class="pill"></span>' + Object.values(SUCS).map(s=>`<button role="tab" data-suc="${s.id}" class="${S.suc===s.id?'on':''}"><span class="sdot ${s.dot}"></span>${s.name}</button>`).join('');
  el.querySelectorAll('button').forEach(b=>b.onclick=()=>setSuc(b.dataset.suc));
  requestAnimationFrame(movePill);
}
function movePill(){
  const el=$('#sucSwitch'), on=el.querySelector('button.on'), pill=el.querySelector('.pill'); if(!on||!pill) return;
  pill.style.left = on.offsetLeft+'px'; pill.style.width = on.offsetWidth+'px';
}
function setSuc(id){
  if(S.suc===id) return;
  S.suc=id; save();
  $$('#sucSwitch button').forEach(b=>b.classList.toggle('on', b.dataset.suc===id)); movePill();
  if(cart.length){ toast({title:'Cambiaste de sucursal', text:'La venta en curso se cobra con el inventario de '+SUCS[id].name+'.'}); }
  go(view);
}
function renderWho(){
  const c = CASHIERS.find(x=>x.id===S.cashier) || CASHIERS[0];
  $('#whoAv').textContent = c.name[0]; $('#whoAv').style.background=c.color;
  $('#whoName').textContent = c.name; $('#whoRole').textContent = c.role;
}
function tick(){ $('#clock').textContent = new Date(nowMs()).toLocaleString('es-MX',{weekday:'short', hour:'numeric', minute:'2-digit'}); }

/* ================= ALERTAS ================= */
function lowList(){
  const out=[];
  for(const suc of ['matriz','suc2']) for(const p of PRODUCTS){ const q=S.stock[suc][p.id]; if(q<=S.min[p.id]) out.push({p, suc, q}); }
  return out.sort((a,b)=>(a.q/S.min[a.p.id])-(b.q/S.min[b.p.id]));
}
function updateBadges(){
  const n = lowList().length;
  const b = $('#bellCount'); b.textContent=n; b.classList.toggle('zero', n===0);
  $$('[data-lowbadge]').forEach(x=>{ x.textContent=n; x.hidden = n===0; });
  const ln=$('#lowN'); if(ln) ln.textContent=n;
}
function openAlerts(){
  gMark('bell');
  const list = lowList();
  openDrawer(`
    <div class="modal-h"><h3>Avisos de inventario</h3><button class="icon-btn" data-close="drawer">✕</button></div>
    <p class="muted" style="font-size:14px;margin-bottom:14px">Productos que llegaron a su mínimo en cada sucursal. El mínimo lo pones tú por producto.</p>
    ${list.length? list.map(({p,suc,q})=>`
      <button class="list-r" style="width:100%;text-align:left" data-prod="${p.id}">
        <img src="${p.img}" alt=""><div class="lr-t"><b>${esc(p.name)}</b><small><span class="sdot ${SUCS[suc].dot}" style="display:inline-block;margin-right:5px"></span>${SUCS[suc].name} · mínimo ${S.min[p.id]}</small></div>
        <div class="lr-v" style="color:var(--coral)">${q}<br><small class="muted" style="font-weight:500">quedan</small></div>
      </button>`).join('') : '<div class="empty"><div class="big">✓</div>Todo en orden. Ningún producto está por acabarse.</div>'}
  `);
  $$('#drawerBody [data-prod]').forEach(b=>b.onclick=()=>openProduct(b.dataset.prod));
}

/* ================= TOASTS ================= */
function toast({title, text, img, alert=false, ms=4200}){
  const t = document.createElement('div'); t.className='toast'+(alert?' alert':'');
  t.innerHTML = (img?`<img src="${img}" alt="">`:'') + `<div><b>${esc(title)}</b><span>${esc(text)}</span></div>`;
  $('#toasts').prepend(t);
  setTimeout(()=>{ t.classList.add('out'); setTimeout(()=>t.remove(), 380); }, ms);
}

/* ================= VENDER ================= */
function renderCats(){
  $('#cats').innerHTML = `<button class="cat all ${cat==='all'?'on':''}" data-cat="all">Todo</button>` +
    CATS.map(c=>`<button class="cat ${cat===c.id?'on':''}" data-cat="${c.id}"><img src="img/${c.img}.jpg" alt="">${c.name}</button>`).join('');
  $$('#cats .cat').forEach(b=>b.onclick=()=>{ cat=b.dataset.cat; renderCats(); renderGrid(); });
}
function stockChip(p, suc=S.suc){
  const q=S.stock[suc][p.id], m=S.min[p.id];
  const cls = q<=m?'low':(q<=m*1.6?'warn':'');
  return `<span class="stockchip ${cls}">${q} en ${SUCS[suc].short}</span>`;
}
function renderGrid(){
  const q = $('#search').value.trim().toLowerCase();
  const list = PRODUCTS.filter(p=>(cat==='all'||p.cat===cat) && (!q || p.name.toLowerCase().includes(q) || p.code.includes(q) || p.pres.toLowerCase().includes(q)));
  $('#grid').innerHTML = list.length ? list.map(p=>{
    const inC = cart.find(c=>c.id===p.id); const low = S.stock[S.suc][p.id]<=S.min[p.id];
    return `<button class="prod" data-id="${p.id}" id="prod-${p.id}">
      <div class="ph"><img loading="lazy" src="${p.img}" alt="">${low?'<span class="flag">Se está acabando</span>':''}${inC?`<span class="incart">${inC.qty}</span>`:''}</div>
      <div class="pb"><span class="pn">${esc(p.name)}</span><span class="pp">${esc(p.pres)}</span>
      <div class="pr"><span class="price mono">${money0(p.price)}</span>${stockChip(p)}</div></div></button>`;
  }).join('') : `<div class="empty" style="grid-column:1/-1"><div class="big">🔎</div>No encontramos «${esc(q)}».</div>`;
  $$('#grid .prod').forEach(b=>b.onclick=()=>addToCart(b.dataset.id));
}
function renderSell(){ renderCats(); renderGrid(); renderCart(); }

function addToCart(id, qty=1, silent=false){
  const p=P[id]; const avail=S.stock[S.suc][id]; const ex=cart.find(c=>c.id===id);
  const cur = ex?ex.qty:0;
  if(cur+qty>avail){ toast({title:'Sin existencias suficientes', text:`En ${SUCS[S.suc].name} quedan ${avail} de ${p.name}.`, img:p.img, alert:true}); return false; }
  if(ex) ex.qty+=qty; else cart.push({id, qty});
  if(!silent) beep(1500,0.05,0.04);
  renderCart(id); updateCard(id); gMark('add');
  const card=$('#prod-'+id); if(card){ card.classList.remove('flash'); void card.offsetWidth; card.classList.add('flash'); }
  const bar=$('#cartBar'); bar.classList.remove('bump'); void bar.offsetWidth; bar.classList.add('bump');
  return true;
}
function updateCard(id){
  const card=$('#prod-'+id); if(!card) return; const p=P[id];
  const inC=cart.find(c=>c.id===id); const ph=card.querySelector('.ph');
  let b=ph.querySelector('.incart');
  if(inC){ if(!b){ b=document.createElement('span'); b.className='incart'; ph.appendChild(b);} b.textContent=inC.qty; } else if(b) b.remove();
  const low=S.stock[S.suc][id]<=S.min[id]; let f=ph.querySelector('.flag');
  if(low && !f){ f=document.createElement('span'); f.className='flag'; f.textContent='Se está acabando'; ph.appendChild(f); } else if(!low && f) f.remove();
  card.querySelector('.stockchip').outerHTML = stockChip(p);
}
function cartTotal(){ return cart.reduce((a,c)=>a+c.qty*P[c.id].price,0); }
function renderCart(bumpId){
  const items=$('#cartItems');
  if(!cart.length){ items.innerHTML = `<div class="empty"><div class="big">🧾</div>Pasa un código de barras o toca un producto para empezar.</div>`; }
  else items.innerHTML = cart.map(c=>{ const p=P[c.id]; return `
    <div class="ci${c.id===bumpId?' bump':''}" data-id="${c.id}">
      <img src="${p.img}" alt="">
      <div><div class="cn">${esc(p.name)}</div><div class="cs">${esc(p.pres)} · ${money0(p.price)}</div>
        <div class="qty"><button data-a="-">−</button><span class="mono">${c.qty}</span><button data-a="+">+</button></div></div>
      <div><div class="ct mono">${money(c.qty*p.price)}</div><button class="rm" data-a="x">Quitar</button></div>
    </div>`; }).join('');
  $$('#cartItems .ci').forEach(row=>{
    const id=row.dataset.id;
    row.querySelectorAll('button').forEach(b=>b.onclick=()=>{
      const c=cart.find(x=>x.id===id); if(!c) return;
      if(b.dataset.a==='+'){ addToCart(id); return; }
      if(b.dataset.a==='-'){ c.qty--; if(c.qty<=0) cart=cart.filter(x=>x.id!==id); }
      if(b.dataset.a==='x'){ cart=cart.filter(x=>x.id!==id); }
      renderCart(); updateCard(id);
    });
  });
  const n = cart.reduce((a,c)=>a+c.qty,0), t=cartTotal();
  $('#cartCount').textContent = n; $('#cartTotal').textContent = money(t);
  $('#payBtn').disabled = !cart.length; $('#payBtn').textContent = cart.length?'Cobrar '+money(t):'Cobrar';
  $('#cartSub').textContent = SUCS[S.suc].name+' · '+(CASHIERS.find(c=>c.id===S.cashier)||{name:''}).name;
  $('#cbN').textContent=n; $('#cbTotal').textContent=money(t);
  $('#cartBar').classList.toggle('show', cart.length>0 && view==='vender');
  $('#clientName').textContent = cartClient ? S.clients.find(c=>c.id===cartClient).name : 'Público en general';
}
function openCart(){ $('#cart').classList.add('open'); }
function closeCart(){ $('#cart').classList.remove('open'); $('#cartBar').classList.toggle('show', cart.length>0 && view==='vender'); }

/* --- lector --- */
let scanBusy=false;
async function scan(forceId){
  const ov=$('#scanner'); ov.hidden=false;
  if(scanBusy) return; scanBusy=true;
  const vf=$('#viewfinder'); vf.classList.remove('hit');
  const pool = PRODUCTS.filter(p=>S.stock[S.suc][p.id]>0 && (cat==='all'||p.cat===cat));
  const p = forceId ? P[forceId] : pool[Math.floor(Math.random()*pool.length)];
  $('#scanImg').src = p.img; $('#scanCode').innerHTML = barcodeSVG(p.code)+`<div>${p.code}</div>`;
  $('#scanResult').innerHTML = 'Apunta al código de barras…';
  await sleep(touring?700:950);
  vf.classList.add('hit'); beep();
  const ok = addToCart(p.id,1,true);
  $('#scanResult').innerHTML = ok ? `<b>${esc(p.name)}</b>${esc(p.pres)} · ${money0(p.price)} · agregado ✓` : `<b>Sin existencias</b>${esc(p.name)}`;
  scanBusy=false;
}
// lector físico: dígitos rápidos + Enter
let kbBuf='', kbLast=0;
document.addEventListener('keydown', e=>{
  if(!$('#app').classList.contains('is-active')) return;
  const now=nowMs();
  if(/^[0-9]$/.test(e.key)){ if(now-kbLast>60) kbBuf=''; kbBuf+=e.key; kbLast=now; }
  else if(e.key==='Enter'){
    const code = kbBuf.length>=8 ? kbBuf : ($('#search')===document.activeElement ? $('#search').value.trim() : '');
    kbBuf='';
    if(code && BY_CODE[code]){ e.preventDefault(); if(view!=='vender') go('vender'); beep(); addToCart(BY_CODE[code].id,1,true); $('#search').value=''; renderGrid(); toast({title:'Producto escaneado', text:BY_CODE[code].name, img:BY_CODE[code].img, ms:1800}); }
  }
});

/* --- cobro --- */
let payMethod='efectivo';
function openPay(){
  if(!cart.length) return;
  closeCart();
  const t=cartTotal();
  $('#payTotal').textContent = money(t);
  payMethod='efectivo'; $$('#payMethod button').forEach(b=>b.classList.toggle('on', b.dataset.m==='efectivo'));
  $('#recv').value='';
  const opts=[...new Set([Math.ceil(t), Math.ceil(t/50)*50, Math.ceil(t/100)*100, Math.ceil(t/500)*500, 1000])].filter(v=>v>=t).slice(0,4);
  $('#bills').innerHTML = opts.map((v,i)=>`<button data-v="${v}">${i===0?'Exacto':money0(v)}</button>`).join('');
  $$('#bills button').forEach(b=>b.onclick=()=>{ $('#recv').value=b.dataset.v; $$('#bills button').forEach(x=>x.classList.toggle('on',x===b)); calcChange(); });
  syncPayArea(); calcChange();
  $('#payModal').hidden=false;
}
function syncPayArea(){
  $('#cashArea').hidden = payMethod!=='efectivo'; $('#otherArea').hidden = payMethod==='efectivo';
  $('#payNote').textContent = payMethod==='tarjeta' ? 'Cobra en tu terminal bancaria y confirma aquí. La venta queda registrada como pago con tarjeta.' : 'Confirma cuando veas la transferencia en tu banca. Queda registrada como transferencia en el corte.';
}
function calcChange(){
  const t=cartTotal(); const r=parseFloat($('#recv').value)||0; const ch=r-t;
  $('#change').textContent = r? money(Math.max(ch,0)) : money(0);
  $('.change').classList.toggle('neg', r>0 && ch<0);
  $('.change span').textContent = r>0 && ch<0 ? 'Falta' : 'Cambio';
  if(r>0 && ch<0) $('#change').textContent = money(-ch);
  $('#confirmPay').disabled = payMethod==='efectivo' && r>0 && ch<0;
}
function confirmPay(){
  const t=cartTotal(); const r=parseFloat($('#recv').value)||t;
  if(payMethod==='efectivo' && r<t) return;
  const suc=S.suc;
  S.counters[suc]++;
  const sale={ id:SUCS[suc].pref+'-'+S.counters[suc], ts:nowMs(), suc, cashier:S.cashier, items:cart.map(c=>({id:c.id, qty:c.qty, price:P[c.id].price})), total:t, method:payMethod, client:cartClient, recv: payMethod==='efectivo'?r:null };
  S.sales.push(sale);
  const alerts=[];
  sale.items.forEach(it=>{ S.stock[suc][it.id]-=it.qty; if(S.stock[suc][it.id]<=S.min[it.id]) alerts.push(it.id); });
  save();
  $('#payModal').hidden=true;
  showTicket(sale); gMark('pay');
  const touched=sale.items.map(i=>i.id); cart=[]; cartClient=null; renderCart(); touched.forEach(updateCard); updateBadges(); closeCart();
  if(alerts.length){
    setTimeout(()=>{
      alerts.forEach((id,i)=>setTimeout(()=>{
        const p=P[id]; const other = suc==='matriz'?'suc2':'matriz';
        toast({alert:true, img:p.img, title:'Se está acabando en '+SUCS[suc].name, text:`${p.name}: quedan ${S.stock[suc][id]} (mínimo ${S.min[id]}). En ${SUCS[other].name} hay ${S.stock[other][id]}.`, ms:4200});
        beep(880,0.12,0.05);
      }, i*500));
      const bell=$('#bellBtn'); bell.classList.remove('ring'); void bell.offsetWidth; bell.classList.add('ring');
    }, 1300);
  }
}
function ticketHTML(sale){
  const c = CASHIERS.find(x=>x.id===sale.cashier)||CASHIERS[0];
  const cl = sale.client ? S.clients.find(x=>x.id===sale.client) : null;
  const n = sale.items.reduce((a,b)=>a+b.qty,0);
  return `<div class="tc"><div class="tb">Peamit Store</div>Desechables y moldes<br>${SUCS[sale.suc].name} · ${SUCS[sale.suc].addr}</div><hr>
  <div class="tl"><span>Folio ${sale.id}</span><span>${new Date(sale.ts).toLocaleString('es-MX',{day:'2-digit',month:'2-digit',year:'numeric',hour:'numeric',minute:'2-digit'})}</span></div>
  <div class="tl"><span>Cajero: ${esc(c.name)}</span><span>${cl?esc(cl.name):'Público en general'}</span></div><hr>
  ${sale.items.map(it=>`<div>${esc(P[it.id].name)}</div><div class="tl"><span>&nbsp;${it.qty} × ${money(it.price)}</span><span>${money(it.qty*it.price)}</span></div>`).join('')}
  <hr><div class="tl"><span>${n} artículo${n>1?'s':''}</span><span></span></div>
  <div class="tl tt"><span>TOTAL</span><span>${money(sale.total)}</span></div>
  <div class="tl"><span>Pago: ${sale.method}</span><span>${sale.recv?money(sale.recv):''}</span></div>
  ${sale.recv?`<div class="tl"><span>Cambio</span><span>${money(sale.recv-sale.total)}</span></div>`:''}
  <hr><div class="tc">¡Gracias por su compra!<br>Precios con IVA incluido</div>`;
}
let lastSale=null;
function showTicket(sale){
  lastSale=sale;
  $('#ticket').innerHTML = ticketHTML(sale);
  $('#ticketMsg').textContent = `Folio ${sale.id} · inventario de ${SUCS[sale.suc].name} actualizado.`;
  const m=$('#ticketModal'); m.hidden=false;
  const anim=m.querySelector('.done-anim'); anim.innerHTML=anim.innerHTML; // reinicia animación
}

/* --- clientes en venta --- */
function openClientPick(){
  $('#clientList').innerHTML = `<button class="cl-it" data-c=""><span class="avatar" style="background:#999">PG</span><div><b>Público en general</b><small>Sin registrar cliente</small></div></button>` +
    S.clients.map(c=>`<button class="cl-it" data-c="${c.id}"><span class="avatar" style="background:${colorFor(c.id)}">${initials(c.name)}</span><div><b>${esc(c.name)}</b><small>${esc(c.giro)}</small></div></button>`).join('');
  $$('#clientList .cl-it').forEach(b=>b.onclick=()=>{ cartClient=b.dataset.c||null; $('#clientModal').hidden=true; renderCart(); });
  $('#clientModal').hidden=false;
}
const PALETTE=['#0f3d2e','#b57d49','#4b5e8a','#8a4b6b','#2f7a6d','#9a6a1f'];
const colorFor = id => PALETTE[(parseInt(id.replace(/\D/g,''))||0)%PALETTE.length];

/* ================= INVENTARIO ================= */
function renderInv(){
  const q=$('#invSearch').value.trim().toLowerCase();
  const low = lowList();
  const tot = s => PRODUCTS.reduce((a,p)=>a+S.stock[s][p.id]*p.price,0);
  $('#invSummary').innerHTML = `
    <div class="inv-s"><small><span class="sdot m"></span>Matriz</small><b class="mono">${money0(tot('matriz'))}</b><small>en mercancía</small></div>
    <div class="inv-s"><small><span class="sdot s"></span>Sucursal 2</small><b class="mono">${money0(tot('suc2'))}</b><small>en mercancía</small></div>
    <div class="inv-s"><small>⚠️ Por acabarse</small><b class="mono" style="color:var(--coral)">${low.length}</b><small>en las 2 tiendas</small></div>`;
  let list = PRODUCTS.filter(p=>!q || p.name.toLowerCase().includes(q) || p.code.includes(q));
  if(invFilter==='low') list = list.filter(p=>S.stock.matriz[p.id]<=S.min[p.id] || S.stock.suc2[p.id]<=S.min[p.id]);
  const maxQ = Math.max(...PRODUCTS.map(p=>Math.max(S.stock.matriz[p.id],S.stock.suc2[p.id])));
  const lvl = (p,s) => { const v=S.stock[s][p.id], lowv=v<=S.min[p.id]; return `<div class="lvl"><span class="n mono"><span class="lbl-m">${SUCS[s].short} </span>${v} <small>${p.pres.startsWith('Pieza')?'pzas':'paq.'}</small></span><div class="bar"><i class="${s==='suc2'?'s':''} ${lowv?'low':''}" style="width:${Math.max(4,v/maxQ*100)}%"></i></div></div>`; };
  $('#invTable').innerHTML = `<div class="it-row it-h"><span>Producto</span><span>Matriz</span><span>Sucursal 2</span><span>Mínimo</span><span>Estado</span></div>` +
    (list.length? list.map(p=>{ const lm=S.stock.matriz[p.id]<=S.min[p.id], ls=S.stock.suc2[p.id]<=S.min[p.id];
      const st = lm&&ls?'Bajo en las 2':lm?'Bajo en Matriz':ls?'Bajo en Suc. 2':'En orden';
      return `<button class="it-row" data-prod="${p.id}" id="inv-${p.id}"><div class="it-p"><img loading="lazy" src="${p.img}" alt=""><div style="min-width:0"><b>${esc(p.name)}</b><small>${esc(p.pres)} · ${p.code}</small></div></div>
      ${lvl(p,'matriz')}${lvl(p,'suc2')}<span class="it-min mono">${S.min[p.id]}</span><span class="state ${lm||ls?'low':'ok'}">${st}</span></button>`; }).join('')
    : '<div class="empty">Sin resultados.</div>');
  $$('#invTable [data-prod]').forEach(b=>b.onclick=()=>openProduct(b.dataset.prod));
  updateBadges();
}
function openProduct(id){
  const p=P[id];
  let entrySuc=S.suc, entryQty=10;
  const moves = S.moves.filter(m=>m.id===id).slice(-5).reverse();
  const soldToday = S.sales.filter(s=>s.ts>=startOfDay(new Date(nowMs())).getTime()).reduce((a,s)=>a+s.items.filter(i=>i.id===id).reduce((x,y)=>x+y.qty,0),0);
  openDrawer(`
    <div class="modal-h"><span class="muted" style="font-size:13px">${CATS.find(c=>c.id===p.cat).name}</span><button class="icon-btn" data-close="drawer">✕</button></div>
    <img class="dr-photo" src="${p.img}" alt="">
    <h3 class="dr-title">${esc(p.name)}</h3>
    <p class="muted" style="margin-top:4px">${esc(p.pres)} · <b class="mono" style="color:var(--ink)">${money(p.price)}</b> · ${soldToday} vendidos hoy</p>
    <div class="barcode">${barcodeSVG(p.code)}<div>${p.code}</div></div>
    <div class="dr-sucs">${['matriz','suc2'].map(s=>`<div class="dr-suc"><small><span class="sdot ${SUCS[s].dot}"></span>${SUCS[s].name}</small><b class="mono" style="${S.stock[s][id]<=S.min[id]?'color:var(--coral)':''}">${S.stock[s][id]}</b><small>${S.stock[s][id]<=S.min[id]?'Se está acabando':'En orden'}</small></div>`).join('')}</div>
    <div class="dr-sec"><h4>Registrar entrada de mercancía</h4>
      <div class="seg big" id="drSuc">${['matriz','suc2'].map(s=>`<button data-s="${s}" class="${s===entrySuc?'on':''}">${SUCS[s].name}</button>`).join('')}</div>
      <div class="dr-line" style="margin-top:10px"><div class="stepper"><button data-st="-">−</button><input id="drQty" class="mono" value="10" inputmode="numeric"><button data-st="+">+</button></div>
      <button class="btn btn-primary" id="drAdd" style="flex:1">Agregar al inventario</button></div></div>
    <div class="dr-sec"><h4>Mínimo para avisarte</h4>
      <div class="dr-line"><div class="stepper"><button data-mn="-">−</button><input id="drMin" class="mono" value="${S.min[id]}" inputmode="numeric"><button data-mn="+">+</button></div>
      <span class="muted" style="font-size:13px">Te avisamos cuando queden ${S.min[id]} o menos en cualquier sucursal.</span></div></div>
    ${moves.length?`<div class="dr-sec"><h4>Últimos movimientos</h4>${moves.map(m=>`<div class="mov"><span>${dmy(m.ts)} ${hhmm(m.ts)} · Entrada ${SUCS[m.suc].name}</span><span>+${m.qty}</span></div>`).join('')}</div>`:''}
  `);
  $$('#drSuc button').forEach(b=>b.onclick=()=>{ entrySuc=b.dataset.s; $$('#drSuc button').forEach(x=>x.classList.toggle('on',x===b)); });
  $$('[data-st]').forEach(b=>b.onclick=()=>{ const i=$('#drQty'); i.value=Math.max(1,(parseInt(i.value)||0)+(b.dataset.st==='+'?1:-1)); });
  $$('[data-mn]').forEach(b=>b.onclick=()=>{ const i=$('#drMin'); i.value=Math.max(0,(parseInt(i.value)||0)+(b.dataset.mn==='+'?1:-1)); S.min[id]=parseInt(i.value); save(); refreshAfterStock(); i.closest('.dr-line').querySelector('span').textContent=`Te avisamos cuando queden ${S.min[id]} o menos en cualquier sucursal.`; });
  $('#drMin').onchange=()=>{ S.min[id]=Math.max(0,parseInt($('#drMin').value)||0); save(); refreshAfterStock(); };
  $('#drAdd').onclick=()=>{ entryQty=Math.max(1,parseInt($('#drQty').value)||0); S.stock[entrySuc][id]+=entryQty; S.moves.push({id, suc:entrySuc, qty:entryQty, ts:nowMs()}); save();
    toast({title:'Entrada registrada', text:`+${entryQty} ${p.name} en ${SUCS[entrySuc].name}.`, img:p.img}); refreshAfterStock(); openProduct(id); };
}
function refreshAfterStock(){ updateBadges(); if(view==='inventario') renderInv(); if(view==='vender') renderGrid(); }

/* ================= DRAWER ================= */
function openDrawer(html){ $('#drawerBody').innerHTML=html; $('#drawer').hidden=false; bindClose($('#drawerBody')); }
function bindClose(root=document){ root.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>{ $('#'+b.dataset.close).hidden=true; }); }

/* ================= CORTE ================= */
const DENOMS=[1000,500,200,100,50,20,10,5,2,1];
let counts={};
function shiftSales(suc=S.suc){ const c=S.caja[suc]; return S.sales.filter(s=>s.suc===suc && s.ts>=c.openedAt); }
function corteData(suc=S.suc){
  const ss=shiftSales(suc); const by=m=>ss.filter(s=>s.method===m).reduce((a,s)=>a+s.total,0);
  const ef=by('efectivo'), tj=by('tarjeta'), tr=by('transferencia');
  return { ss, ef, tj, tr, fondo:S.caja[suc].fondo, expected:S.caja[suc].fondo+ef, total:ef+tj+tr };
}
function renderCorte(){
  const d=corteData(); const c=S.caja[S.suc];
  $('#corteSub').textContent = `${SUCS[S.suc].name} · caja abierta desde las ${hhmm(c.openedAt)} · ${d.ss.length} ventas en el turno`;
  $('#corteKv').innerHTML = `
    <div class="r"><span>Fondo inicial</span><b class="mono">${money(d.fondo)}</b></div>
    <div class="r"><span>💵 Ventas en efectivo</span><b class="mono">${money(d.ef)}</b></div>
    <div class="r"><span>💳 Tarjeta</span><b class="mono">${money(d.tj)}</b></div>
    <div class="r"><span>🏦 Transferencia</span><b class="mono">${money(d.tr)}</b></div>
    <div class="r"><span>Total vendido en el turno</span><b class="mono">${money(d.total)}</b></div>`;
  $('#corteExpected').textContent = money(d.expected);
  counts = {}; DENOMS.forEach(v=>counts[v]=0);
  renderDenoms();
}
function renderDenoms(){
  $('#denoms').innerHTML = DENOMS.map(v=>`<div class="den"><span class="dv mono">$${v.toLocaleString('es-MX')}<small>${v>=20?'billete':'moneda'}</small></span><div class="qty"><button data-d="${v}" data-a="-">−</button><span class="mono" id="dn-${v}">${counts[v]}</span><button data-d="${v}" data-a="+">+</button></div></div>`).join('');
  $$('#denoms button').forEach(b=>b.onclick=()=>{ const v=+b.dataset.d; counts[v]=Math.max(0,counts[v]+(b.dataset.a==='+'?1:-1)); $('#dn-'+v).textContent=counts[v]; calcDiff(); });
  calcDiff();
}
function calcDiff(){
  const counted = DENOMS.reduce((a,v)=>a+v*counts[v],0); const d=corteData(); const diff=counted-d.expected;
  $('#counted').textContent=money(counted);
  $('#diff').textContent = (diff>0?'+':'')+money(diff);
  const box=$('#diffBox'); box.classList.toggle('ok', counted>0 && Math.abs(diff)<0.5); box.classList.toggle('bad', counted>0 && Math.abs(diff)>=0.5);
  return {counted, diff};
}
async function autoCount(animate){
  const d=corteData(); let rest=Math.round(d.expected); counts={}; DENOMS.forEach(v=>counts[v]=0);
  const target={}; DENOMS.forEach(v=>{ target[v]=Math.floor(rest/v); rest-=target[v]*v; });
  if(target[1000]>2){ target[500]+=(target[1000]-2)*2; target[1000]=2; }
  if(!animate){ counts=target; renderDenoms(); return; }
  renderDenoms();
  for(const v of DENOMS){ while(counts[v]<target[v]){ const step=Math.max(1,Math.ceil(target[v]/6)); counts[v]=Math.min(target[v],counts[v]+step); $('#dn-'+v).textContent=counts[v]; calcDiff(); await sleep(45); } }
}
function closeCash(){
  const {counted, diff} = calcDiff(); const d=corteData(); const c=CASHIERS.find(x=>x.id===S.cashier)||CASHIERS[0];
  if(!counted){ toast({title:'Primero cuenta el efectivo', text:'Pon cuántos billetes y monedas hay en la caja.', alert:true}); return; }
  const top = {}; d.ss.forEach(s=>s.items.forEach(i=>top[i.id]=(top[i.id]||0)+i.qty));
  const t3 = Object.entries(top).sort((a,b)=>b[1]-a[1]).slice(0,3);
  const okd = Math.abs(diff)<0.5;
  const html = `
    <div class="modal-h"><h3>Corte de caja</h3><button class="icon-btn" data-close="closeModal">✕</button></div>
    <div class="ticket" id="corteTicket" style="margin:6px auto 16px">
      <div class="tc"><div class="tb">Peamit Store</div>Corte de caja · ${SUCS[S.suc].name}</div><hr>
      <div class="tl"><span>Abrió</span><span>${new Date(S.caja[S.suc].openedAt).toLocaleString('es-MX',{day:'2-digit',month:'2-digit',hour:'numeric',minute:'2-digit'})}</span></div>
      <div class="tl"><span>Cerró</span><span>${new Date(nowMs()).toLocaleString('es-MX',{day:'2-digit',month:'2-digit',hour:'numeric',minute:'2-digit'})}</span></div>
      <div class="tl"><span>Cerró la caja</span><span>${esc(c.name)}</span></div><hr>
      <div class="tl"><span>Ventas (${d.ss.length})</span><span>${money(d.total)}</span></div>
      <div class="tl"><span>Efectivo</span><span>${money(d.ef)}</span></div>
      <div class="tl"><span>Tarjeta</span><span>${money(d.tj)}</span></div>
      <div class="tl"><span>Transferencia</span><span>${money(d.tr)}</span></div>
      <div class="tl"><span>Fondo</span><span>${money(d.fondo)}</span></div><hr>
      <div class="tl"><span>Esperado en caja</span><span>${money(d.expected)}</span></div>
      <div class="tl"><span>Contado</span><span>${money(counted)}</span></div>
      <div class="tl tt"><span>${okd?'CUADRA':'DIFERENCIA'}</span><span>${okd?'✓':(diff>0?'+':'')+money(diff)}</span></div><hr>
      <div>Lo más vendido del turno:</div>${t3.map(([id,q])=>`<div class="tl"><span>${esc(P[id].name.slice(0,26))}</span><span>${q}</span></div>`).join('')}
    </div>
    <div class="ticket-actions"><button class="btn btn-outline" id="printCorte">🖨 Imprimir corte</button><button class="btn btn-primary" id="newShift">Abrir caja nueva</button></div>`;
  gMark('corte');
  $('#closeBody').innerHTML=html; $('#closeModal').hidden=false; bindClose($('#closeBody'));
  $('#printCorte').onclick=()=>printHTML($('#corteTicket').outerHTML);
  $('#newShift').onclick=()=>{ S.caja[S.suc].closings.push({ts:nowMs(), counted, diff}); S.caja[S.suc].openedAt=nowMs(); save(); $('#closeModal').hidden=true; renderCorte(); toast({title:'Caja nueva abierta', text:'Fondo de '+money(S.caja[S.suc].fondo)+' en '+SUCS[S.suc].name+'.'}); };
}
function printHTML(html){ $('#printArea').innerHTML = html.startsWith('<div class="ticket"')?html:`<div class="ticket">${html}</div>`; window.print(); }

/* ================= REPORTES ================= */
function periodRange(p){
  const t0=startOfDay(new Date(nowMs())); const end=nowMs();
  if(p==='hoy') return { from:t0.getTime(), to:end, prevFrom:t0.getTime()-864e5, prevTo:end-864e5, label:'vs ayer a esta hora' };
  const days = p==='semana'?7:30; const from = t0.getTime()-(days-1)*864e5;
  return { from, to:end, prevFrom: from-days*864e5, prevTo: end-days*864e5, label: p==='semana'?'vs 7 días anteriores':'vs 30 días anteriores', days };
}
function renderReports(){
  const R=periodRange(repPeriod);
  const inSuc = s => repSuc==='ambas' || s.suc===repSuc;
  const cur = S.sales.filter(s=>s.ts>=R.from && s.ts<=R.to && inSuc(s));
  const prev = S.sales.filter(s=>s.ts>=R.prevFrom && s.ts<R.prevTo && inSuc(s));
  const sum = a => a.reduce((x,s)=>x+s.total,0);
  const pcs = a => a.reduce((x,s)=>x+s.items.reduce((y,i)=>y+i.qty,0),0);
  const dl = (a,b,alt) => { if(!b) return ''; const v=(a-b)/b*100; if(v<0) return `<span class="dl muted" style="font-weight:500">${alt||''}</span>`; return `<span class="dl ${v>=0?'up':'dn'}">${v>=0?'▲':'▼'} ${Math.abs(v).toFixed(0)}% <span class="muted" style="font-weight:500">${R.label}</span></span>`; };
  const k = [
    ['Ventas', money0(sum(cur)), dl(sum(cur),sum(prev))],
    ['Tickets', cur.length, dl(cur.length,prev.length)],
    ['Ticket promedio', money0(cur.length?sum(cur)/cur.length:0), dl(cur.length?sum(cur)/cur.length:0, prev.length?sum(prev)/prev.length:0, 'por venta')],
    ['Paquetes y piezas', pcs(cur).toLocaleString('es-MX'), dl(pcs(cur),pcs(prev))],
  ];
  $('#kpis').innerHTML = k.map(([a,b,c])=>`<div class="kpi"><small>${a}</small><b class="mono">${b}</b>${c}</div>`).join('');

  // gráfica
  let buckets=[], labels=[];
  if(repPeriod==='hoy'){ for(let h=9;h<=20;h++){ buckets.push({from:R.from+h*36e5, to:R.from+(h+1)*36e5}); labels.push(h+''); } $('#chartTitle').textContent='Ventas por hora · hoy'; }
  else { for(let i=0;i<R.days;i++){ const f=R.from+i*864e5; buckets.push({from:f,to:f+864e5}); const d=new Date(f); labels.push(R.days===7? d.toLocaleDateString('es-MX',{weekday:'short'}).replace('.','') : (i%5===0||i===R.days-1? d.getDate()+'' : '')); } $('#chartTitle').textContent= R.days===7?'Ventas por día · últimos 7 días':'Ventas por día · últimos 30 días'; }
  const series = buckets.map(b=>{ const inB=S.sales.filter(s=>s.ts>=b.from&&s.ts<b.to); return { m: repSuc!=='suc2'? sum(inB.filter(s=>s.suc==='matriz')):0, s: repSuc!=='matriz'? sum(inB.filter(s=>s.suc==='suc2')):0 }; });
  const max = Math.max(400, ...series.map(v=>v.m+v.s));
  const W=640,H=240,pl=44,pb=22,pt=8, bw=(W-pl)/series.length;
  const nice = (()=>{ const raw=max/4; const p=Math.pow(10,Math.floor(Math.log10(raw))); return Math.ceil(raw/p)*p; })();
  let g=''; for(let i=0;i<=4;i++){ const y=H-pb-(i*nice/ (nice*4))*(H-pb-pt); const v=i*nice; g+=`<line class="grid-l" x1="${pl}" x2="${W}" y1="${y}" y2="${y}"/><text x="${pl-6}" y="${y+3}" text-anchor="end">${v>=1000?(+(v/1000).toFixed(1))+'k':Math.round(v)}</text>`; }
  const sc = v => v/(nice*4)*(H-pb-pt);
  let bars=''; series.forEach((v,i)=>{ const x=pl+i*bw+bw*0.18, w=bw*0.64; const hm=sc(v.m), hs=sc(v.s);
    bars+=`<rect class="bm" x="${x}" y="${H-pb-hm}" width="${w}" height="${hm}" rx="3"><title>${money0(v.m)}</title></rect><rect class="bs" x="${x}" y="${H-pb-hm-hs}" width="${w}" height="${hs}" rx="3"><title>${money0(v.s)}</title></rect>`;
    if(labels[i]) bars+=`<text x="${x+w/2}" y="${H-6}" text-anchor="middle">${labels[i]}</text>`; });
  $('#chart').innerHTML = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">${g}${bars}</svg>`;
  // animación de barras
  $$('#chart rect').forEach(r=>{ const h=r.getAttribute('height'), y=r.getAttribute('y'); r.setAttribute('height',0); r.setAttribute('y',H-pb); requestAnimationFrame(()=>requestAnimationFrame(()=>{ r.setAttribute('height',h); r.setAttribute('y',y); })); });

  // split
  const all = S.sales.filter(s=>s.ts>=R.from && s.ts<=R.to);
  const sm=sum(all.filter(s=>s.suc==='matriz')), ss=sum(all.filter(s=>s.suc==='suc2')); const tt=sm+ss||1;
  const cm=all.filter(s=>s.suc==='matriz').length, cs=all.filter(s=>s.suc==='suc2').length;
  $('#split').innerHTML = `<div class="split-bar"><i class="m" style="width:${sm/tt*100}%">${Math.round(sm/tt*100)}%</i><i class="s" style="width:${ss/tt*100}%">${Math.round(ss/tt*100)}%</i></div>
    <div class="split-rows"><div class="r"><span><span class="sdot m" style="display:inline-block;margin-right:8px"></span>Matriz</span><b class="mono">${money0(sm)}</b></div>
    <div class="r"><span><span class="sdot s" style="display:inline-block;margin-right:8px"></span>Sucursal 2</span><b class="mono">${money0(ss)}</b></div>
    <div class="r"><span class="muted">Tickets</span><span class="mono">${cm} · ${cs}</span></div></div>`;
  // top
  const top={}; cur.forEach(s=>s.items.forEach(i=>{ top[i.id]=top[i.id]||{q:0,v:0}; top[i.id].q+=i.qty; top[i.id].v+=i.qty*i.price; }));
  const tl=Object.entries(top).sort((a,b)=>b[1].v-a[1].v).slice(0,5); const tmax=tl.length?tl[0][1].v:1;
  $('#top').innerHTML = tl.map(([id,o],i)=>`<div class="list-r"><span class="rank">${i+1}</span><img src="${P[id].img}" alt=""><div class="lr-t"><b>${esc(P[id].name)}</b><small>${o.q} vendidos</small><div class="hbar"><i style="width:${o.v/tmax*100}%"></i></div></div><div class="lr-v mono">${money0(o.v)}</div></div>`).join('') || '<div class="empty">Aún no hay ventas en este periodo.</div>';
  // cajero
  const bc={}; cur.forEach(s=>{ bc[s.cashier]=bc[s.cashier]||{n:0,v:0}; bc[s.cashier].n++; bc[s.cashier].v+=s.total; });
  $('#byCashier').innerHTML = CASHIERS.filter(c=>bc[c.id]).map(c=>`<div class="list-r"><span class="avatar" style="background:${c.color};width:36px;height:36px;font-size:13px">${c.name[0]}</span><div class="lr-t"><b>${c.name}</b><small>${c.role} · ${bc[c.id].n} ventas</small></div><div class="lr-v mono">${money0(bc[c.id].v)}</div></div>`).join('') || '<div class="empty">Sin ventas.</div>';
  // método
  const bm={efectivo:0,tarjeta:0,transferencia:0}; cur.forEach(s=>bm[s.method]+=s.total); const bt=sum(cur)||1;
  const ic={efectivo:'💵',tarjeta:'💳',transferencia:'🏦'};
  $('#byMethod').innerHTML = Object.entries(bm).map(([m,v])=>`<div class="list-r"><span style="font-size:22px;width:36px;text-align:center">${ic[m]}</span><div class="lr-t"><b style="text-transform:capitalize">${m}</b><div class="hbar"><i style="width:${v/bt*100}%;background:var(--kraft)"></i></div></div><div class="lr-v mono">${money0(v)}<br><small class="muted" style="font-weight:500">${Math.round(v/bt*100)}%</small></div></div>`).join('');
}

/* ================= CLIENTES ================= */
function clientStats(c){
  const ss=S.sales.filter(s=>s.client===c.id).sort((a,b)=>b.ts-a.ts);
  const m30=nowMs()-30*864e5; const mon=ss.filter(s=>s.ts>=m30);
  const fav={}; ss.forEach(s=>s.items.forEach(i=>fav[i.id]=(fav[i.id]||0)+i.qty));
  return { ss, total:mon.reduce((a,s)=>a+s.total,0), n:mon.length, last:ss[0], fav:Object.entries(fav).sort((a,b)=>b[1]-a[1]).slice(0,3).map(x=>x[0]) };
}
function renderClients(){
  $('#clients').innerHTML = S.clients.map(c=>{ const st=clientStats(c); return `<button class="client" data-c="${c.id}">
    <div class="ch"><span class="avatar" style="background:${colorFor(c.id)}">${initials(c.name)}</span><div><b>${esc(c.name)}</b><small>${esc(c.giro)} · compra más en ${SUCS[c.suc].name}</small></div></div>
    <div class="cstats"><div><small>Últimos 30 días</small><b class="mono">${money0(st.total)}</b></div><div><small>Compras</small><b class="mono">${st.n}</b></div><div><small>Última</small><b>${st.last?dmy(st.last.ts):'—'}</b></div></div>
    <div class="likes">${st.fav.map(id=>`<span class="tag">${esc(P[id].name.split(' ').slice(0,3).join(' '))}</span>`).join('')}</div></button>`; }).join('');
  $$('#clients .client').forEach(b=>b.onclick=()=>openClient(b.dataset.c));
}
function openClient(id){
  const c=S.clients.find(x=>x.id===id); const st=clientStats(c);
  openDrawer(`
    <div class="modal-h"><span class="muted" style="font-size:13px">${esc(c.giro)}</span><button class="icon-btn" data-close="drawer">✕</button></div>
    <div class="ch" style="display:flex;gap:14px;align-items:center;margin:6px 0 14px"><span class="avatar" style="background:${colorFor(c.id)};width:56px;height:56px;font-size:19px">${initials(c.name)}</span><h3 class="dr-title">${esc(c.name)}</h3></div>
    <div class="dr-sucs"><div class="dr-suc"><small>Compró en 30 días</small><b class="mono">${money0(st.total)}</b></div><div class="dr-suc"><small>Compras en 30 días</small><b class="mono">${st.n}</b></div></div>
    <div class="dr-sec"><h4>Lo que más compra</h4>${st.fav.map(pid=>`<div class="list-r"><img src="${P[pid].img}" alt=""><div class="lr-t"><b>${esc(P[pid].name)}</b><small>${esc(P[pid].pres)}</small></div><button class="btn btn-outline" style="height:34px;padding:0 12px;font-size:13px" data-sell="${pid}">Vender</button></div>`).join('')}</div>
    <div class="dr-sec"><h4>Historial de compras</h4><div class="hist">${st.ss.slice(0,12).map(s=>`<div class="hist-it"><div class="hh"><span>${dmy(s.ts)} · ${hhmm(s.ts)}</span><span class="mono">${money(s.total)}</span></div><div class="hs">${SUCS[s.suc].name} · ${s.id} · ${s.items.map(i=>i.qty+'× '+P[i.id].name.split(' ').slice(0,3).join(' ')).join(', ')}</div></div>`).join('')}</div></div>`);
  $$('#drawerBody [data-sell]').forEach(b=>b.onclick=()=>{ $('#drawer').hidden=true; go('vender'); cartClient=id; addToCart(b.dataset.sell); });
}

/* ================= LOGIN ================= */
let pinSel=null, pinVal='';
function renderLogin(){
  $('#cashiers').innerHTML = CASHIERS.map(c=>`<button class="cashier" data-c="${c.id}"><span class="avatar" style="background:${c.color}">${c.name[0]}</span><div><b>${c.name}</b><small>${c.role}</small></div></button>`).join('');
  $$('#cashiers .cashier').forEach(b=>b.onclick=()=>pickCashier(b.dataset.c));
  $('#keypad').innerHTML = ['1','2','3','4','5','6','7','8','9','','0','⌫'].map(k=>k?`<button data-k="${k}">${k}</button>`:'<span></span>').join('');
  $$('#keypad button').forEach(b=>b.onclick=()=>pinKey(b.dataset.k));
}
function pickCashier(id){
  pinSel=CASHIERS.find(c=>c.id===id); pinVal='';
  $$('#cashiers .cashier').forEach(b=>b.classList.toggle('sel', b.dataset.c===id));
  $('#pinWrap').hidden=false; $('#pinWho').textContent='Hola, '+pinSel.name+'. Escribe tu PIN'; $('#pinHint').textContent=pinSel.pin; drawPin();
}
function drawPin(){ $$('#pinDots i').forEach((d,i)=>d.classList.toggle('f', i<pinVal.length)); }
function pinKey(k){
  if(!pinSel) return;
  if(k==='⌫'){ pinVal=pinVal.slice(0,-1); drawPin(); return; }
  if(pinVal.length>=4) return;
  pinVal+=k; drawPin(); beep(1200,0.03,0.03);
  if(pinVal.length===4){
    if(pinVal===pinSel.pin){ setTimeout(()=>enterApp(pinSel), 220); }
    else { const d=$('#pinDots'); d.classList.add('err'); setTimeout(()=>{ d.classList.remove('err'); pinVal=''; drawPin(); }, 450); }
  }
}
function enterApp(c){
  S.cashier=c.id; S.suc=c.home; save();
  show('app'); renderNav(); renderSuc(); renderWho(); go('vender');
  gMark('login');
  if(!touring && GUIDE.filter(g=>gDone[g.id]).length<GUIDE.length) setTimeout(()=>toggleGuide(true), 450);
}

/* ================= PORTADA: ticket vivo ================= */
async function liveTicket(){
  const seq=['v16','t500','cm','tn','bk']; const el=$('#ltItems'); let n=1042;
  while(true){
    if(!$('#intro').classList.contains('is-active')){ await sleep(1000); continue; }
    el.innerHTML=''; let tot=0; $('#ltFolio').textContent='M-'+(n++); $('#ltMsg').textContent='Escaneando…';
    for(const id of seq.slice(0, 3+Math.floor(Math.random()*3))){
      await sleep(1100); const p=P[id]; const q=1+Math.floor(Math.random()*2); tot+=q*p.price;
      const d=document.createElement('div'); d.className='lt-it'; d.innerHTML=`<span>${q} × ${esc(p.name.split(' ').slice(0,3).join(' '))}</span><span class="mono">${money0(q*p.price)}</span>`; el.appendChild(d);
      $('#ltTotal').textContent=money(tot);
    }
    await sleep(700); $('#ltMsg').textContent='Venta registrada · inventario al día'; await sleep(2600);
  }
}
function countUp(){ $$('[data-count]').forEach(el=>{ const t=+el.dataset.count; el.textContent=t; }); }
function scrollReveal(){
  const io=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} }),{threshold:.15});
  $$('.reveal-on-scroll').forEach(el=>io.observe(el));
}

/* ================= RECORRIDO ================= */
const tourSteps = 9;
function spot(el, pad=8){
  const s=$('#spot'); if(!el){ s.hidden=true; return; }
  const r=el.getBoundingClientRect(); s.hidden=false;
  Object.assign(s.style,{left:(r.left-pad)+'px', top:(r.top-pad)+'px', width:(r.width+pad*2)+'px', height:(r.height+pad*2)+'px'});
}
function cap(i, text){ $('#tbStep').textContent=i+'/'+tourSteps; $('#tbText').textContent=text; $('#tbProg').style.width=(i/tourSteps*100)+'%'; }
let tourAbort=false;
const T = async ms => { await sleep(ms); if(tourAbort) throw new Error('abort'); };
const isMobile = () => matchMedia('(max-width:1023px)').matches;
async function startTour(){
  tourAbort=false; touring=true; document.body.classList.add('touring');
  localStorage.removeItem(KEY); S=seedState(); cart=[]; cartClient=null; cat='all';
  $$('.overlay').forEach(o=>o.hidden=true);
  $('#tourBar').hidden=false;
  try{
    // 1 login
    cap(1,'Karla llega a la Matriz y entra a la caja con su PIN.');
    show('login'); renderLogin(); await T(900);
    pickCashier('karla'); spot($('#pinWrap')); await T(700);
    for(const k of '2222'){ const b=[...$$('#keypad button')].find(x=>x.dataset.k===k); b.classList.add('press'); pinKey(k); await T(260); b.classList.remove('press'); }
    await T(700); spot(null);
    // 2 escanear
    cap(2,'Pasa los productos por el lector y entran solos al ticket.');
    await T(900);
    for(const id of ['v16','v16','t500','tn']){ await scan(id); await T(1050); }
    $('#scanner').hidden=true; await T(300);
    // 3 venta lista
    cap(3,'4 productos, total calculado. Ella no tecleó ni un precio.');
    if(isMobile()){ openCart(); await T(500); spot($('#cart'),0); } else spot($('#cart'));
    await T(2300);
    // 4 cobrar
    cap(4,'Cobra en efectivo: le dan $500 y el sistema le dice el cambio.');
    spot(null); openPay(); await T(900);
    const b500=[...$$('#bills button')].find(b=>+b.dataset.v===500) || $$('#bills button').slice(-1)[0];
    b500.click(); spot($('.change'),6); await T(2200); spot(null);
    // 5 ticket
    cap(5,'Sale el ticket y el inventario de la Matriz se actualiza solo.');
    confirmPay(); await T(2600);
    // 6 aviso
    cap(6,'Aviso: el vaso de 16 oz llegó a su mínimo en Matriz. En Sucursal 2 sí hay.');
    $('#ticketModal').hidden=true; await T(1500); spot($('#bellBtn'),4); await T(2600); spot(null);
    // 7 inventario
    cap(7,'Inventario de las 2 sucursales lado a lado, en tiempo real.');
    go('inventario'); await T(500);
    const row=$('#inv-v16'); row.scrollIntoView({block:'center'}); await T(400); row.classList.add('hl'); spot(row,4); await T(3000); spot(null);
    // 8 corte
    cap(8,'Corte de caja: cuenta billetes y el sistema te dice si cuadra.');
    go('corte'); await T(700); if(isMobile()) $('.corte-right').scrollIntoView({block:'start'}); await T(300);
    await autoCount(true); await T(300); spot($('#diffBox'),6); await T(2400); spot(null);
    // 9 reportes
    cap(9,'Reportes: cuánto vende cada sucursal, lo más vendido y quién vendió.');
    repPeriod='hoy'; repSuc='ambas'; syncSeg(); go('reportes'); await T(600); spot($('#kpis'),6); await T(2000); spot(null);
    if(isMobile()){ $('#split').scrollIntoView({block:'center', behavior:'smooth'}); await T(1800); } else { spot($('#split').closest('.card'),4); await T(1800); spot(null); }
    const ls=S.sales[S.sales.length-1];
    $('#endStats').innerHTML = [
      ['4','productos escaneados, sin teclear precios'],
      [money0(ls.recv-ls.total),'de cambio calculado al instante'],
      ['1','aviso de «se está acabando» en cuanto pasó'],
      ['$0.00','de diferencia en el corte de caja'],
    ].map(([a,b],i)=>`<div style="animation-delay:${.15+i*.12}s"><b class="mono">${a}</b><span>${b}</span></div>`).join('');
    endTour(true);
  }catch(e){ endTour(false); }
}
function endTour(showEnd){
  touring=false; document.body.classList.remove('touring'); $('#tourBar').hidden=true; spot(null);
  $('#scanner').hidden=true; $('#payModal').hidden=true; $('#ticketModal').hidden=true;
  if(showEnd) $('#tourEnd').hidden=false;
  else if(!$('#app').classList.contains('is-active')) { show('intro'); }
}
function syncSeg(){
  $$('#repPeriod button').forEach(b=>b.classList.toggle('on', b.dataset.p===repPeriod));
  $$('#repSuc button').forEach(b=>b.classList.toggle('on', b.dataset.s===repSuc));
}


/* ================= GUÍA ESCRITA ================= */
const GUIDE = [
  { id:'login',  t:'Entra con tu PIN', d:'Elige a un cajero y escribe el PIN de prueba que sale en pantalla.' },
  { id:'add',    t:'Agrega productos', d:'Toca «Escanear» (simula el lector) o toca cualquier producto.', go:'vender' },
  { id:'pay',    t:'Cobra la venta', d:'Toca «Cobrar», elige el billete y confirma. Sale el ticket y el inventario se descuenta solo.', go:'vender' },
  { id:'bell',   t:'Revisa los avisos', d:'Toca la campana 🔔: ahí ves qué se está acabando y en qué sucursal.' },
  { id:'inv',    t:'Mira el inventario de las 2 tiendas', d:'Abre «Inventario»: Matriz y Sucursal 2 lado a lado, en tiempo real.', go:'inventario' },
  { id:'corte',  t:'Haz el corte de caja', d:'En «Corte de caja» toca «Llenar con el ejemplo» y luego «Cerrar caja».', go:'corte' },
  { id:'rep',    t:'Consulta tus reportes', d:'En «Reportes» cambia entre Hoy, 7 y 30 días, y entre sucursales.', go:'reportes' },
];
const GKEY='peamit-guia-v1';
let gDone = (()=>{ try{ return JSON.parse(localStorage.getItem(GKEY))||{}; }catch(e){ return {}; } })();
function renderGuideIntro(){
  const el=$('#guideIntro'); if(!el) return;
  el.innerHTML = GUIDE.map(g=>`<li><b>${g.t}.</b> ${g.d}</li>`).join('');
}
function renderGuide(){
  const n = GUIDE.filter(g=>gDone[g.id]).length;
  $('#guideCount').textContent = n+'/'+GUIDE.length;
  $('#guideProg').style.width = (n/GUIDE.length*100)+'%';
  const next = GUIDE.find(g=>!gDone[g.id]);
  $('#guideSub').textContent = n===GUIDE.length ? '¡Listo! Ya viste todo el sistema.' : `Paso ${GUIDE.indexOf(next)+1} de ${GUIDE.length}`;
  $('#guideList').innerHTML = GUIDE.map((g,i)=>`<li class="${gDone[g.id]?'done':''} ${next&&next.id===g.id?'next':''}" ${g.go?`data-go="${g.go}"`:''}>
    <span class="gl-n">${gDone[g.id]?'✓':i+1}</span><div><b>${g.t}</b><small>${g.d}</small></div></li>`).join('');
  $$('#guideList li[data-go]').forEach(li=>li.onclick=()=>{ go(li.dataset.go); if(isMobile()) $('#guide').hidden=true; });
  $('#guideTip').innerHTML = !gDone.pay ? '💡 <b>Tip:</b> en Matriz vende 2 paquetes de «Vaso transparente 16 oz» y verás cómo te avisa que se está acabando.' : (n===GUIDE.length ? '¿Quieres empezar de cero? Toca «Reiniciar muestra» en el menú.' : '');
  $('#guideBtn').classList.toggle('complete', n===GUIDE.length);
}
function gMark(id){
  if(gDone[id]) return; gDone[id]=true; try{ localStorage.setItem(GKEY, JSON.stringify(gDone)); }catch(e){}
  renderGuide();
  const b=$('#guideBtn'); b.classList.remove('pulse'); void b.offsetWidth; b.classList.add('pulse');
}
function toggleGuide(force){ const g=$('#guide'); g.hidden = force===undefined ? !g.hidden : !force; if(!g.hidden) renderGuide(); }

/* ================= EVENTOS ================= */
function bind(){
  const tryIt=()=>{ show('login'); renderLogin(); };
  $('#btnTry').onclick=tryIt; $('#btnTry2').onclick=tryIt;
  $('#backIntro').onclick=()=>show('intro');
  $('#search').addEventListener('input', renderGrid);
  $('#scanBtn').onclick=()=>scan();
  $('#scanAgain').onclick=()=>scan();
  $('#payBtn').onclick=openPay;
  $('#cartBar').onclick=openCart;
  $('#closeCart').onclick=closeCart;
  $('#clientPick').onclick=openClientPick;
  $$('#payMethod button').forEach(b=>b.onclick=()=>{ payMethod=b.dataset.m; $$('#payMethod button').forEach(x=>x.classList.toggle('on',x===b)); syncPayArea(); calcChange(); });
  $('#recv').addEventListener('input', ()=>{ $$('#bills button').forEach(x=>x.classList.remove('on')); calcChange(); });
  $('#confirmPay').onclick=confirmPay;
  $('#newSale').onclick=()=>{ $('#ticketModal').hidden=true; $('#search').focus({preventScroll:true}); };
  $('#printTicket').onclick=()=>lastSale && printHTML(ticketHTML(lastSale));
  $('#bellBtn').onclick=openAlerts;
  $('#guideBtn').onclick=()=>toggleGuide();
  $('#guideClose').onclick=()=>toggleGuide(false);
  $('#whoBtn').onclick=()=>{ show('login'); renderLogin(); pinSel=null; $('#pinWrap').hidden=true; };
  $('#resetDemo').onclick=()=>{ localStorage.removeItem(KEY); localStorage.removeItem(GKEY); gDone={}; S=seedState(); cart=[]; S.cashier=S.cashier||'letty'; enterApp(CASHIERS.find(c=>c.id==='letty')); toast({title:'Muestra reiniciada', text:'Inventario y ventas de ejemplo como al inicio.'}); };
  $$('#invFilter button').forEach(b=>b.onclick=()=>{ invFilter=b.dataset.f; $$('#invFilter button').forEach(x=>x.classList.toggle('on',x===b)); renderInv(); });
  $('#invSearch').addEventListener('input', renderInv);
  $('#autoCount').onclick=()=>autoCount(true);
  $('#closeCash').onclick=closeCash;
  $$('#repPeriod button').forEach(b=>b.onclick=()=>{ repPeriod=b.dataset.p; syncSeg(); renderReports(); });
  $$('#repSuc button').forEach(b=>b.onclick=()=>{ repSuc=b.dataset.s; syncSeg(); renderReports(); });
  bindClose();
  $$('.overlay').forEach(o=>o.addEventListener('click', e=>{ if(e.target===o && !touring && o.id!=='tourEnd') o.hidden=true; }));
  document.addEventListener('keydown', e=>{ if(e.key==='Escape' && !touring) $$('.overlay').forEach(o=>{ if(o.id!=='tourEnd') o.hidden=true; }); });
  window.addEventListener('resize', ()=>{ movePill(); });
}

/* ================= INICIO ================= */
bind(); renderGuideIntro(); renderGuide(); countUp(); scrollReveal(); liveTicket(); tick(); setInterval(tick, 30000);
if(location.hash==='#sistema'){ show('login'); renderLogin(); }
})();
