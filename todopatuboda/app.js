/* TodoPaTuBoda · muestras de rediseño · lógica compartida */
(function(){
const SITE='https://todopatuboda.com';
const F=n=>`${SITE}/fondos/${String(n).padStart(2,'0')}.webp`;
const U=(id,w=1600)=>`https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;
window.TPB={F,U,SITE};

const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
const COLS=[
 {n:'Arco de mármol',ids:[1,2,3,45,46,47,48]},
 {n:'Terraza',ids:range(4,12)},
 {n:'Rosas y mármol',ids:[13,14,15,16,17,21,22,23]},
 {n:'Mármol y oro',ids:[18,19,20]},
 {n:'Mármol fluido',ids:range(24,32)},
 {n:'Oro fluido',ids:range(33,40)},
 {n:'Flores de papel',ids:range(41,44)},
 {n:'Atardecer',ids:range(49,54)},
 {n:'Relieve de rosas',ids:[55,56]},
];
const STATE={novios:'Yaakov & Rajel',fecha:'domingo 15 de noviembre de 2026',lugar:'Salón Jardín Real'};

function invHTML(id){
 return `<div class="inv" style="background-image:url(${F(id)})"><div class="inv-t">
  <p class="inv-he">בס״ד</p>
  <p class="inv-he2">קול ששון וקול שמחה<br>קול חתן וקול כלה</p>
  <p class="inv-s">Con mucha alegría y agradecimiento a Hashem tenemos el honor de invitarlos a compartir el matrimonio de nuestros queridos hijos</p>
  <p class="inv-n" data-k="novios">${STATE.novios}</p>
  <p class="inv-s">Que se llevará a cabo Beezrat Hashem el</p>
  <p class="inv-d" data-k="fecha">${STATE.fecha}</p>
  <p class="inv-s">5 de Kislev de 5787</p>
  <p class="inv-l" data-k="lugar">${STATE.lugar}</p>
  <p class="inv-s">Polanco, Ciudad de México</p>
 </div></div>`;
}
window.TPB.invHTML=invHTML;

function syncState(){document.querySelectorAll('[data-k]').forEach(e=>{const k=e.dataset.k;if(STATE[k]!==undefined&&e.tagName!=='INPUT')e.textContent=STATE[k]})}

/* Colección: chips + rejilla */
function mountCollection(root){
 if(!root)return;
 const chips=root.querySelector('[data-chips]'),grid=root.querySelector('[data-grid]');
 chips.innerHTML=COLS.map((c,i)=>`<button class="chip${i?'':' on'}" data-i="${i}">${c.n}<span>${c.ids.length}</span></button>`).join('');
 const show=i=>{
  grid.classList.add('swap');
  setTimeout(()=>{grid.innerHTML=COLS[i].ids.map((id,k)=>`<button class="card" data-id="${id}" style="--d:${k*60}ms">${invHTML(id)}<span class="card-l">${COLS[i].n} · ${k+1}</span><span class="card-cta">Personalizar</span></button>`).join('')+`<a href="#crear" class="card-more" aria-label="Empezar gratis" style="--d:${COLS[i].ids.length*60}ms"><b>↑</b>56 diseños<small>Todo se puede cambiar</small></a>`;grid.classList.remove('swap');tiltAll(grid)},180);
 };
 chips.addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;chips.querySelectorAll('.chip').forEach(x=>x.classList.toggle('on',x===b));show(+b.dataset.i)});
 grid.addEventListener('click',e=>{const c=e.target.closest('.card');if(c)openEditor(+c.dataset.id)});
 show(0);
}

/* Editor en vivo (modal) */
let CHOSEN=null;
function colName(id){for(const c of COLS){const k=c.ids.indexOf(id);if(k>-1)return c.n+' · '+(k+1)}return ''}
function showChosen(){if(!CHOSEN)return;document.querySelectorAll('[data-chosen]').forEach(e=>{e.innerHTML=`<div class="chosen">${invHTML(CHOSEN)}<div><b>Tu diseño</b><span>${colName(CHOSEN)}</span></div></div>`})}
function openEditor(id){
 const m=modal(`<div class="ed">
  <div class="ed-prev">${invHTML(id)}</div>
  <div class="ed-form">
   <p class="eyebrow">Pruébalo aquí mismo</p>
   <h3>Escribe sobre la invitación</h3>
   <p class="mut">Cambia los nombres y la fecha: así de fácil es en tu panel.</p>
   <label>Los novios<input data-in="novios" value="${STATE.novios}"></label>
   <label>Fecha<input data-in="fecha" value="${STATE.fecha}"></label>
   <label>Lugar<input data-in="lugar" value="${STATE.lugar}"></label>
   <a href="#crear" class="btn btn-p btn-lg" data-close data-use="${id}">Usar este diseño <i>→</i></a>
   <p class="tiny">Diseñarla es gratis · Pagas solo al mandarla</p>
  </div></div>`,'wide');
 m.querySelector('[data-use]').addEventListener('click',()=>{CHOSEN=id;showChosen()});
 m.querySelectorAll('[data-in]').forEach(inp=>inp.addEventListener('input',()=>{STATE[inp.dataset.in]=inp.value||' ';syncState()}));
}
window.TPB.openEditor=openEditor;

/* Modal genérico */
function modal(html,cls=''){
 const w=document.createElement('div');w.className='mdl '+cls;
 w.innerHTML=`<div class="mdl-bg" data-close></div><div class="mdl-box" role="dialog" aria-modal="true"><button class="mdl-x" data-close aria-label="Cerrar">×</button>${html}</div>`;
 document.body.appendChild(w);document.body.style.overflow='hidden';
 requestAnimationFrame(()=>w.classList.add('on'));
 const close=()=>{w.classList.remove('on');document.body.style.overflow='';setTimeout(()=>w.remove(),350);document.removeEventListener('keydown',esc)};
 const esc=e=>{if(e.key==='Escape')close()};document.addEventListener('keydown',esc);
 w.addEventListener('click',e=>{if(e.target.closest('[data-close]'))close()});
 w.close=close;return w;
}
window.TPB.modal=modal;

/* Entrar */
function phoneField(){return `<div class="phone"><select aria-label="País"><option>🇲🇽 +52</option><option>🇮🇱 +972</option><option>🇺🇸 +1</option></select><input inputmode="tel" placeholder="55 1234 5678" required></div>`}
function codeStep(box,title,done){
 box.innerHTML=`<p class="eyebrow">Te mandamos un código por WhatsApp</p><h3>${title}</h3><p class="mut">Escribe los 4 números (en esta muestra cualquiera sirve).</p>
 <div class="code">${'<input maxlength="1" inputmode="numeric">'.repeat(4)}</div><div class="code-links"><a href="#" data-resend>Reenviar código</a><a href="#" data-close>Cambiar número</a></div>`;
 box.querySelector('[data-resend]').addEventListener('click',e=>{e.preventDefault();toast('Te mandamos un código nuevo por WhatsApp.')});
 const ins=[...box.querySelectorAll('.code input')];ins[0].focus();
 ins.forEach((inp,i)=>inp.addEventListener('input',()=>{if(inp.value&&ins[i+1])ins[i+1].focus();if(ins.every(x=>x.value))setTimeout(done,350)}));
}
function openLogin(){
 const m=modal(`<div class="auth"><div class="logo-x">${logo()}</div><h3>Entra con tu WhatsApp</h3><p class="mut">Sin contraseñas. Te mandamos un código y listo.</p>
 <form><label class="lbl">Tu WhatsApp</label>${phoneField()}<button class="btn btn-p btn-lg btn-full">Entrar <i>→</i></button></form>
 <p class="tiny">¿No tienes cuenta? <a href="#crear" data-close>Crear mi invitación</a></p></div>`);
 const box=m.querySelector('.auth');
 box.querySelector('form').addEventListener('submit',e=>{e.preventDefault();codeStep(box,'Revisa tu WhatsApp',()=>{box.innerHTML=`<div class="ok-ic">✓</div><h3>¡Bienvenido de vuelta!</h3><p class="mut">Aquí entrarías a tu panel con tus eventos.</p><button class="btn btn-p btn-lg btn-full" data-close>Listo</button>`;confetti()})});
}
window.TPB.openLogin=openLogin;

/* Crear cuenta */
function mountSignup(root){
 if(!root)return;
 const form=root.querySelector('form');
 form.querySelectorAll('.seg button').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();form.querySelectorAll('.seg button').forEach(x=>x.classList.toggle('on',x===b))}));
 form.addEventListener('submit',e=>{e.preventDefault();const nm=(form.querySelector('[name=nombre]').value||'').split(' ')[0];
  const box=form.parentElement;box.classList.add('stepping');
  codeStep(box,'Confirma tu número',()=>{box.innerHTML=`<div class="ok-ic">✓</div><h3>¡Listo${nm?', '+nm:''}! Tu cuenta está creada</h3>${CHOSEN?`<p class="mut">Guardamos tu diseño «${colName(CHOSEN)}». Ahora escribe tus textos y sube a tus invitados. Diseñar es gratis: pagas solo cuando mandes las invitaciones.</p><a href="#" class="btn btn-p btn-lg btn-full" data-login>Ir a mi panel <i>→</i></a>`:`<p class="mut">El siguiente paso es elegir tu diseño. Diseñar es gratis: pagas solo cuando mandes las invitaciones.</p><a href="#coleccion" class="btn btn-p btn-lg btn-full">Elegir mi diseño <i>→</i></a>`}`;confetti()});
 });
}

/* FAQ */
const FAQ=[
 ['¿Mis invitados tienen que descargar algo?','No. Les llega un mensaje normal de WhatsApp con la invitación. La abren, confirman con un toque y listo.'],
 ['¿De qué número les llega?','De nuestro número oficial de WhatsApp Business verificado por Meta ("Todo Pa Tu Boda"). Es el mismo para todos los eventos; aparece con tu nombre y foto de la invitación dentro del mensaje.'],
 ['¿Qué pasa si alguien no tiene WhatsApp?','Puedes compartirles el link de la invitación por correo, iMessage o cualquier otro medio. Pueden ver la invitación y confirmar su asistencia desde el link, sin necesidad de WhatsApp.'],
 ['¿Puedo cambiar la invitación después de mandarla?','Sí. Si cambia el lugar, la hora o algo del diseño, actualizas tu panel y cuando el invitado vuelva a abrir el link ve la versión nueva. Para cambios mayores también puedes reenviar.'],
 ['¿Cómo pago y me pueden facturar?','Un solo pago por evento, por transferencia SPEI a nuestra cuenta (te aparecen los datos al elegir tu plan). Facturación disponible a solicitud —escríbenos antes de pagar con tus datos fiscales.'],
 ['¿Cuánto tiempo antes la mando?','Lo típico es de 3 a 6 semanas antes. Diseñas cuando quieras y eliges la fecha exacta en que el bot las manda. Nosotros nos encargamos de los recordatorios automáticos a quienes no contesten.'],
];
function mountFAQ(root){
 if(!root)return;
 root.innerHTML=FAQ.map(([q,a],i)=>`<div class="faq-i${i?'':' open'}"><button class="faq-q"><span>${q}</span><i></i></button><div class="faq-a"><p>${a}</p></div></div>`).join('');
 root.addEventListener('click',e=>{const q=e.target.closest('.faq-q');if(!q)return;const it=q.parentElement;const was=it.classList.contains('open');root.querySelectorAll('.faq-i').forEach(x=>x.classList.remove('open'));if(!was)it.classList.add('open')});
}

/* WhatsApp demo */
function mountWA(root){
 if(!root)return;
 root.querySelectorAll('.bub .inv').forEach(e=>{if(e.children.length)return;const m=(e.style.backgroundImage||'').match(/(\d+)\.webp/);if(!m)return;const d=document.createElement('div');d.innerHTML=invHTML(+m[1]);const n=d.firstElementChild;n.style.width=(e.dataset.w||'180')+'px';e.replaceWith(n)});
 const btns=root.querySelectorAll('[data-rsvp]'),cnt=document.querySelectorAll('[data-count]'),reply=root.querySelector('[data-reply]');
 let played=false;
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&!played){played=true;root.classList.add('play');const chs=root.querySelector('.chat');setTimeout(()=>{if(chs)chs.scrollTo({top:chs.scrollHeight,behavior:'smooth'})},1400);setTimeout(()=>{reply&&reply.classList.add('show');bump()},2600)}}),{threshold:.35});io.observe(root);
 btns.forEach(b=>b.addEventListener('click',()=>{const ch=root.querySelector('.chat');reply.textContent=b.dataset.rsvp;setTimeout(()=>{if(ch)ch.scrollTop=ch.scrollHeight},50);reply.classList.remove('show');void reply.offsetWidth;reply.classList.add('show');if(b.dataset.rsvp==='Asistiré')bump()}));
}
let confirmed=126;
function bump(){confirmed++;document.querySelectorAll('[data-count]').forEach(c=>{c.textContent=confirmed;c.classList.remove('pop');void c.offsetWidth;c.classList.add('pop')})}

/* Contadores animados */
function counters(){
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);const el=e.target,to=+el.dataset.to,dur=1400,t0=performance.now();
  const f=t=>{const p=Math.min(1,(t-t0)/dur);el.textContent=Math.round(to*(1-Math.pow(1-p,3))).toLocaleString('es-MX');if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)}),{threshold:.5});
 document.querySelectorAll('[data-to]').forEach(e=>io.observe(e));
}

/* Revelado al hacer scroll */
function reveal(){
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
 document.querySelectorAll('.rv').forEach(e=>io.observe(e));
}

/* Inclinación 3D */
function tilt(el,max=8){
 if(matchMedia('(hover:none)').matches)return;
 el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform=`perspective(900px) rotateY(${x*max}deg) rotateX(${-y*max}deg) translateY(-4px)`;el.style.setProperty('--mx',(x+.5)*100+'%');el.style.setProperty('--my',(y+.5)*100+'%')});
 el.addEventListener('pointerleave',()=>{el.style.transform=''});
}
function tiltAll(r=document){r.querySelectorAll('[data-tilt],.card').forEach(e=>{if(!e._t){e._t=1;tilt(e,+e.dataset.tilt||7)}})}

/* Botón magnético */
function magnetic(){if(matchMedia('(hover:none)').matches)return;document.querySelectorAll('.btn-p,.btn-mag').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.translate=`${(e.clientX-r.left-r.width/2)*.15}px ${(e.clientY-r.top-r.height/2)*.25}px`});b.addEventListener('pointerleave',()=>b.style.translate='')})}

/* Confeti dorado */
function confetti(){
 const c=document.createElement('canvas');c.className='confetti';document.body.appendChild(c);const x=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;
 const cols=['#c9ab6e','#a8874a','#e9dfc8','#16203a','#fffdf8'];const P=Array.from({length:140},()=>({x:innerWidth/2,y:innerHeight*.45,vx:(Math.random()-.5)*14,vy:-Math.random()*13-4,r:Math.random()*6+3,c:cols[Math.random()*5|0],a:Math.random()*6,s:(Math.random()-.5)*.3}));
 let t=0;(function f(){x.clearRect(0,0,c.width,c.height);P.forEach(p=>{p.vy+=.35;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.a+=p.s;x.save();x.translate(p.x,p.y);x.rotate(p.a);x.fillStyle=p.c;x.fillRect(-p.r/2,-p.r/4,p.r,p.r/2);x.restore()});if(++t<150)requestAnimationFrame(f);else c.remove()})();
}
window.TPB.confetti=confetti;
function dust(host){if(!host||matchMedia('(prefers-reduced-motion:reduce)').matches)return;const c=document.createElement('canvas');c.className='dust';host.prepend(c);const x=c.getContext('2d');let W,H;const fit=()=>{W=c.width=host.offsetWidth;H=c.height=host.offsetHeight};fit();addEventListener('resize',fit);
 const P=Array.from({length:70},()=>({x:Math.random(),y:Math.random(),r:Math.random()*2.2+.6,v:Math.random()*.25+.08,a:Math.random()*6.28,o:Math.random()*.6+.25}));
 (function f(){x.clearRect(0,0,W,H);P.forEach(p=>{p.y-=p.v/H*2;p.a+=.01;if(p.y<-.02){p.y=1.02;p.x=Math.random()}const px=p.x*W+Math.sin(p.a)*14,py=p.y*H;const g=x.createRadialGradient(px,py,0,px,py,p.r*3);g.addColorStop(0,`rgba(201,171,110,${p.o})`);g.addColorStop(1,'rgba(201,171,110,0)');x.fillStyle=g;x.beginPath();x.arc(px,py,p.r*3,0,6.28);x.fill()});requestAnimationFrame(f)})();}
window.TPB.dust=dust;

/* Logo: mismo estilo, nuevo nombre */
function logo(){return `<span class="logo"><span class="lg-a">TodoPa</span><span class="lg-b">TuBoda</span></span>`}
window.TPB.logo=logo;

/* Toast */
function toast(t){const d=document.createElement('div');d.className='toast';d.textContent=t;document.body.appendChild(d);requestAnimationFrame(()=>d.classList.add('on'));setTimeout(()=>{d.classList.remove('on');setTimeout(()=>d.remove(),400)},2400)}

/* Header que cambia al bajar + barra móvil */
function hideBars(){
 const bar=document.querySelector('.mbar'),fab=document.querySelector('.fab');const t=[...document.querySelectorAll('#crear,footer')];if(!t.length)return;
 const seen=new Set();const io=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?seen.add(e.target):seen.delete(e.target));const h=seen.size>0;bar&&bar.classList.toggle('hide',h);fab&&fab.classList.toggle('hide',h)},{threshold:.05});t.forEach(x=>io.observe(x));
}
function chrome(){
 const h=document.querySelector('.hdr');const bar=document.querySelector('.mbar');
 const f=()=>{const y=scrollY;h&&h.classList.toggle('scrolled',y>30);bar&&bar.classList.toggle('on',y>innerHeight*.55);
  const prog=document.querySelector('.prog');if(prog)prog.style.transform=`scaleX(${y/(document.documentElement.scrollHeight-innerHeight)})`};
 addEventListener('scroll',f,{passive:true});f();
 const mt=document.querySelector('.menu-t');mt&&mt.addEventListener('click',()=>{const o=document.body.classList.toggle('menu-open');mt.textContent=o?'×':'☰';mt.style.fontSize=o?'28px':''});
 document.querySelectorAll('.mnav a').forEach(x=>x.addEventListener('click',()=>{document.body.classList.remove('menu-open');if(mt){mt.textContent='☰';mt.style.fontSize=''}}));
}

document.addEventListener('DOMContentLoaded',()=>{
 document.querySelectorAll('[data-logo]').forEach(e=>e.innerHTML=logo());
 mountCollection(document.querySelector('[data-collection]'));
 mountFAQ(document.querySelector('[data-faq]'));
 mountWA(document.querySelector('[data-wa]'));
 mountSignup(document.querySelector('[data-signup]'));
 document.addEventListener('click',e=>{
  const a=e.target.closest('[data-login]');if(a){e.preventDefault();openLogin()}
  const l=e.target.closest('[data-lang]');if(l){e.preventDefault();document.querySelectorAll('[data-lang]').forEach(x=>x.classList.toggle('on',x.dataset.lang===l.dataset.lang));if(l.dataset.lang!=='es')toast('En la muestra solo está el español; el sitio real cambia de idioma aquí.')}
  const ex=e.target.closest('[data-demo-inv]');if(ex){e.preventDefault();openEditor(+ex.dataset.demoInv||47)}
 });
 counters();reveal();tiltAll();magnetic();chrome();hideBars();
});
})();
