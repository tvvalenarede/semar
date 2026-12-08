'use strict';

/* ============================================================
   PROTEÇÕES DE DISSUASÃO (não impedem inspeção externa)
   ============================================================ */
(() => {
  document.addEventListener('contextmenu', event => {
    if (!event.target.closest('input, textarea, select, [contenteditable="true"]')) event.preventDefault();
  });
  document.addEventListener('dragstart', event => {
    if (event.target.closest('img')) event.preventDefault();
  });
  document.addEventListener('keydown', event => {
    const key = (event.key || '').toLowerCase();
    const blocked = event.key === 'F12' ||
      (event.ctrlKey && event.shiftKey && ['i','j','c'].includes(key)) ||
      (event.ctrlKey && ['u','s'].includes(key));
    if (blocked) { event.preventDefault(); event.stopPropagation(); }
  }, true);
})();

/* ============================================================
   ⚠️  CONFIGURAÇÃO — SUBSTITUA PELOS DADOS REAIS DO SEMAR
   ============================================================ */
const C = {
  addr: 'Vale do Paraíba — SP',
  phone: '(12) 3000-0000',            /* ← telefone da central */
  wa: '5512999999999',                /* ← WhatsApp (só números, com 55) */
  waL: '(12) 99999-9999',             /* ← WhatsApp formatado */
  email: 'contato@semar.com.br',
  cnpj: '',                           /* ← CNPJ (opcional) */
  fee: 7.90, free: 150, min: 30,
  ig: 'supermercadosemar',
  fb: 'supermercadosemar'
};

/* ============================================================
   CIDADES DO VALE DO PARAÍBA
   → loja:true = cidade que possui loja Semar
   → u:'https://...' = LINK DA LOJA (preencher depois)
   ============================================================ */
const CIDADES = [
  {n:'Aparecida',loja:true,u:''},
  {n:'Arapeí',loja:false,u:''},
  {n:'Areias',loja:false,u:''},
  {n:'Bananal',loja:false,u:''},
  {n:'Caçapava',loja:true,u:''},
  {n:'Cachoeira Paulista',loja:true,u:''},
  {n:'Campos do Jordão',loja:false,u:''},
  {n:'Canas',loja:false,u:''},
  {n:'Cruzeiro',loja:true,u:''},
  {n:'Cunha',loja:false,u:''},
  {n:'Guaratinguetá',loja:true,u:''},
  {n:'Igaratá',loja:false,u:''},
  {n:'Jacareí',loja:true,u:''},
  {n:'Jambeiro',loja:false,u:''},
  {n:'Lagoinha',loja:false,u:''},
  {n:'Lavrinhas',loja:false,u:''},
  {n:'Lorena',loja:true,u:''},
  {n:'Monteiro Lobato',loja:false,u:''},
  {n:'Natividade da Serra',loja:false,u:''},
  {n:'Paraibuna',loja:false,u:''},
  {n:'Pindamonhangaba',loja:true,u:''},
  {n:'Piquete',loja:false,u:''},
  {n:'Potim',loja:true,u:''},
  {n:'Queluz',loja:false,u:''},
  {n:'Redenção da Serra',loja:false,u:''},
  {n:'Roseira',loja:false,u:''},
  {n:'Santa Branca',loja:false,u:''},
  {n:'Santo Antônio do Pinhal',loja:false,u:''},
  {n:'São Bento do Sapucaí',loja:false,u:''},
  {n:'São José do Barreiro',loja:false,u:''},
  {n:'São José dos Campos',loja:true,u:''},
  {n:'São Luiz do Paraitinga',loja:false,u:''},
  {n:'Silveiras',loja:false,u:''},
  {n:'Taubaté',loja:true,u:''},
  {n:'Tremembé',loja:true,u:''}
];

/* ===== CATEGORIAS / PRODUTOS ===== */
const CATS = [['promo','🏷️','Promoções'],['merc','🛒','Mercearia'],['acou','🥩','Açougue'],['pad','🥖','Padaria'],['hort','🥬','Hortifruti'],['lat','🧈','Laticínios'],['beb','🥤','Bebidas'],['limp','🧹','Limpeza'],['higi','💄','Perfumaria e Higiene'],['pet','🐾','Pet Shop'],['cong','❄️','Congelados']];
const PR = `merc|🍚|Arroz Branco Tipo 1 5kg|24.90|29.90|un
merc|🫘|Feijão Carioca 1kg|7.49|8.99|un
merc|🍝|Macarrão Espaguete 500g|3.99|4.99|un
merc|🍬|Açúcar Refinado 1kg|4.49|5.49|un
merc|☕|Café Torrado e Moído 500g|16.90|19.90|un
merc|🌾|Farinha de Trigo 1kg|5.29||un
merc|🍅|Molho de Tomate 340g|2.79||un
merc|🧂|Sal Refinado 1kg|2.49||un
merc|🫗|Óleo de Soja 900ml|6.79|7.99|un
acou|🍗|Frango Inteiro Congelado|12.90||kg
acou|🍗|Coxa e Sobrecoxa|11.90|13.90|kg
acou|🥩|Carne Moída|34.90||kg
acou|🌭|Linguiça Toscana|21.90||kg
acou|🥩|Bife de Alcatra|59.90||kg
pad|🥖|Pão Francês|14.90||kg
pad|🍞|Pão de Forma 500g|7.29||un
pad|🍰|Bolo de Fubá|9.90||un
pad|🍪|Biscoito Recheado 130g|2.99||un
hort|🍌|Banana Prata|5.99||kg
hort|🍅|Tomate|7.90|9.50|kg
hort|🥔|Batata|5.49||kg
hort|🧅|Cebola|4.99||kg
hort|🍎|Maçã|9.90||kg
hort|🥬|Alface|3.49||un
lat|🥛|Leite Integral 1L|4.99|5.99|un
lat|🧀|Queijo Mussarela|39.90||kg
lat|🥣|Iogurte Natural 170g|2.99||un
lat|🧈|Manteiga 200g|12.90||un
lat|🥚|Ovos Brancos — Dúzia|9.90||dz
beb|🥤|Refrigerante Cola 2L|8.99||un
beb|🍇|Suco de Uva 1L|7.49||un
beb|💧|Água Mineral 1,5L|2.49||un
beb|🍺|Cerveja Lata 350ml|3.99|4.49|un
limp|🧴|Detergente 500ml|2.49|3.29|un
limp|🧺|Sabão em Pó 1kg|12.90||un
limp|🧪|Água Sanitária 1L|4.29||un
limp|🧻|Papel Toalha 2un|6.90||un
limp|🧹|Desinfetante 500ml|4.90||un
higi|🧻|Papel Higiênico 12 rolos|18.90||pct
higi|🧼|Sabonete 90g|2.99||un
higi|🧴|Shampoo 350ml|11.90|13.90|un
higi|🪥|Creme Dental 90g|3.49||un
pet|🐶|Ração para Cães Adultos 1kg|14.90||un
pet|🐱|Ração para Gatos 1kg|17.90||un
cong|🍕|Pizza Congelada 460g|16.90||un
cong|🍔|Hambúrguer 672g|19.90|22.90|un
cong|🍨|Sorvete 1,5L|18.90||un
promo|🎁|Kit Promoção Relâmpago|29.90|49.90|kit`.split('\n').map((l,i)=>{const[c,e,n,p,o,u]=l.split('|');return{id:i+1,c,e,n,p:+p,o:+o||0,u}});

const UN = {un:'Unidade',kg:'por kg',dz:'Dúzia',pct:'Pacote',kit:'Kit'};
const $ = s => document.querySelector(s);
const brl = n => n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const esc = s => String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ld = (k,d) => {try{const v=JSON.parse(localStorage.getItem(k));return v??d}catch(e){return d}};
const sv = (k,v) => {try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const P = id => PR.find(p=>p.id===id);
const RAW = 'https://raw.githubusercontent.com/tvvalenarede/supermercadosemar/main/';
/* ↑ TROQUE se o repositório for outro (ex.: tvvalenarede/supermercadoalcinda) */

const PH = (t,i) => 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d71920"/><stop offset="1" stop-color="#5c0c10"/></linearGradient></defs><rect width="800" height="500" fill="url(#g)"/><text x="400" y="280" font-size="130" text-anchor="middle">${i||'🏪'}</text><text x="400" y="370" font-family="Arial" font-size="34" font-weight="bold" fill="#ffd200" text-anchor="middle">${t}</text></svg>`);

function onerr(el,f,l){
  if(!el.dataset.f){el.dataset.f='1';el.src=RAW+f;return}
  el.onerror=null;el.src=PH(l,'🏪');
}
function eImg(e){
  if(typeof e==='string'&&e.indexOf('img:')===0){
    const f=e.slice(4);
    return `<img src="./${esc(f)}" alt="" loading="lazy" onerror="onerr(this,'${esc(f)}','Semar')">`;
  }
  return e;
}

let V = {cat:'all',q:'',s:''}, cart = ld('rnd_cart',{}), tm;
function toast(t){const e=$('#ts');e.textContent=t;e.classList.add('on');clearTimeout(tm);tm=setTimeout(()=>e.classList.remove('on'),2600)}

/* ================= CIDADE / LOJAS ================= */
function chipsCid(){
  $('#citychips').innerHTML = CIDADES.filter(c=>c.loja).slice(0,8)
    .map(c=>`<button onclick="irCid('${c.n}')">${c.n}</button>`).join('');
}
function cidades(){
  op(`<button class="x" onclick="cm()">✕</button>
      <h3>📍 Escolha sua cidade</h3>
      <p class="un">Atendemos todo o Vale do Paraíba. Selecione a cidade para acessar a loja Semar mais próxima.</p>
      <input id="cq" class="ctin" placeholder="Buscar cidade..." autocomplete="off" oninput="fCid()">
      <div class="ct-grid" id="ctg"></div>`,true);
  fCid();
}
function fCid(){
  const q = nz(($('#cq').value||'').trim());
  const l = CIDADES.filter(c=>nz(c.n).includes(q));
  $('#ctg').innerHTML = l.length ? l.map(c=>
    `<button class="ct" onclick="irCid('${c.n}')"><span>${c.n}</span>${c.loja?'<span class="bg">LOJA</span>':''}</button>`
  ).join('') : '<p class="emp" style="grid-column:1/-1">Nenhuma cidade encontrada.</p>';
}
function irCid(n){
  const c = CIDADES.find(x=>x.n===n);
  if(!c) return;
  $('#addr').textContent = n+' — Vale do Paraíba/SP';
  if(c.u){window.open(c.u,'_blank');return}
  if(c.loja){toast('Loja Semar de '+n+' — link em breve 🚧')}
  else{toast('Ainda não temos loja em '+n+' 😉')}
}
function lojasSec(){
  $('#lj').innerHTML = CIDADES.filter(c=>c.loja).map(c=>
    `<div class="lc"><b>📍 ${c.n}</b><span>Vale do Paraíba — SP</span>
     <button class="${c.u?'':'em'}" onclick="irCid('${c.n}')">${c.u?'Ver loja':'Em breve'}</button></div>`
  ).join('');
}

/* ================= WHATSAPP ================= */
function zap(){
  if(items().length){dr(1);toast("Confira seus itens e toque em Finalizar compra.")}
  else{$('#vitrine').scrollIntoView({behavior:'smooth'});toast("Toque em Adicionar nos produtos. Depois finalize pelo WhatsApp!")}
}

/* ================= NAVEGAÇÃO ================= */
function nav(){
  $('#nav').innerHTML =
    `<button class="ch lj" onclick="cidades()">🏬 Nossas lojas</button>`+
    [['all','🏠','Todas'],...CATS].map(c=>`<button class="ch ${V.cat===c[0]?'on':''}" onclick="cat('${c[0]}')">${c[1]} ${c[2]}</button>`).join('');
}
function cat(c){V.cat=c;V.q='';$('#q').value='';nav();grid();$('#vitrine').scrollIntoView({behavior:'smooth'})}
function busca(e){e.preventDefault();V.q=$('#q').value;V.cat='all';nav();grid();$('#vitrine').scrollIntoView({behavior:'smooth'});return false}
const nz = s => (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');

/* ================= VITRINE ================= */
function grid(){
  let l = PR.filter(p=>V.cat==='all'||(V.cat==='promo'?p.o>0:p.c===V.cat));
  if(V.q.trim()) l = l.filter(p=>nz(p.n).includes(nz(V.q.trim())));
  if(V.s==='a') l.sort((a,b)=>a.p-b.p);
  if(V.s==='d') l.sort((a,b)=>b.p-a.p);
  if(V.s==='n') l.sort((a,b)=>a.n.localeCompare(b.n));
  const ct = CATS.find(c=>c[0]===V.cat);
  $('#vt').textContent = V.q.trim() ? `${l.length} resultado(s) para "${V.q}"` : (ct ? ct[2] : 'Todos os produtos');
  $('#gr').innerHTML = l.length ? l.map(p=>`<article class="pc">
   <div class="pi" onclick="prod(${p.id})">${eImg(p.e)}${p.o?`<span class="bd">-${Math.round((1-p.p/p.o)*100)}%</span>`:''}</div>
   <h3 class="pn" onclick="prod(${p.id})">${esc(p.n)}</h3>
   <div><span class="old">${p.o?brl(p.o):''}</span><span class="now">${brl(p.p)}</span></div>
   <span class="un">${UN[p.u]}</span>
   <button class="add" onclick="add(${p.id})">Adicionar</button></article>`).join('')
   : '<p class="emp" style="grid-column:1/-1">Nenhum produto encontrado.</p>';
}
function prod(id){
  const p = P(id);
  op(`<button class="x" onclick="cm()">✕</button><div class="pd"><div class="pi">${eImg(p.e)}</div><div>
    <h3>${esc(p.n)}</h3>${p.o?`<span class="old">${brl(p.o)}</span>`:''}
    <div class="now" style="font-size:26px">${brl(p.p)}</div>
    <p class="un" style="margin-bottom:12px">${UN[p.u]} • ${(CATS.find(c=>c[0]===p.c)||[])[2]}</p>
    <div class="qt"><button onclick="pq(-1)">−</button><span id="pqv">1</span><button onclick="pq(1)">+</button></div>
    <button class="pri" style="margin-top:14px" onclick="add(${p.id},+$('#pqv').textContent);cm()">Adicionar ao carrinho</button>
  </div></div>`);
}
function pq(d){const e=$('#pqv');e.textContent=Math.max(1,Math.min(99,+e.textContent+d))}

/* ================= CARRINHO ================= */
const items = () => Object.keys(cart).map(k=>({p:P(+k),q:cart[k]})).filter(i=>i.p);
const sub = () => items().reduce((s,i)=>s+i.p.p*i.q,0);
function add(id,q=1){cart[id]=Math.min(99,(cart[id]||0)+q);sc();toast('✓ Adicionado ao carrinho')}
function chg(id,d){cart[id]=(cart[id]||0)+d;if(cart[id]<=0)delete cart[id];sc()}
function rm(id){delete cart[id];sc()}
function sc(){sv('rnd_cart',cart);$('#cc').textContent=items().reduce((s,i)=>s+i.q,0);rc()}
function rc(){
  const l = items();
  $('#cb').innerHTML = l.length ? l.map(({p,q})=>`<div class="ci">
   <span class="e">${eImg(p.e)}</span>
   <div><b>${esc(p.n)}</b><br>${brl(p.p)} • ${UN[p.u]}<br>
     <span class="qt" style="margin-top:4px"><button onclick="chg(${p.id},-1)">−</button><span>${q}</span><button onclick="chg(${p.id},1)">+</button></span>
   </div>
   <div style="text-align:right"><b>${brl(p.p*q)}</b><br><button class="lk" onclick="rm(${p.id})">remover</button></div>
 </div>`).join('') : '<p class="emp">Seu carrinho está vazio.</p>';
  $('#cf').innerHTML = l.length ?
   `<div class="rw"><span>Subtotal</span><b>${brl(sub())}</b></div>
    <p class="un">Taxa de entrega calculada no fechamento (grátis acima de ${brl(C.free)}).</p>
    <button class="pri" onclick="checkout()">Finalizar compra</button>
    <button class="sec2" onclick="clr()">Esvaziar carrinho</button>` : '';
}
function clr(){cart={};sc()}
function dr(o){$('#dr').classList.toggle('on',!!o);$('#ov').classList.toggle('on',!!o);if(o)rc()}

/* ================= MODAIS ================= */
function op(h,wide){const b=$('#mb');b.className='box'+(wide?' wide':'');b.innerHTML=h;$('#mo').classList.add('on')}
function cm(){$('#mo').classList.remove('on')}
document.addEventListener('keydown',e=>{if(e.key==='Escape'){cm();dr(0)}});

/* ================= CONTA ================= */
const users = () => ld('rnd_users',[]);
const me = () => users().find(u=>u.email===ld('rnd_ses',''));
function hdr(){const u=me();$('#accl').textContent=u?u.name.split(' ')[0]:'Entrar'}
function conta(){me()?area('pedidos'):auth('in')}
function auth(t){
  op(`<button class="x" onclick="cm()">✕</button>
  <div class="tabs"><button class="${t=='in'?'on':''}" onclick="auth('in')">Entrar</button><button class="${t=='up'?'on':''}" onclick="auth('up')">Criar conta</button></div>`+
  (t=='in'
   ? `<form class="fm" onsubmit="return login(event)"><label>E-mail<input name="email" type="email" required autocomplete="email"></label><label>Senha<input name="pw" type="password" required autocomplete="current-password"></label><div class="er" id="er"></div><button class="pri">Entrar</button></form>`
   : `<form class="fm" onsubmit="return reg(event)"><label>Nome completo<input name="name" required minlength="3" autocomplete="name"></label><label>E-mail<input name="email" type="email" required autocomplete="email"></label><label>WhatsApp (com DDD)<input name="phone" required inputmode="tel" placeholder="(12) 90000-0000" autocomplete="tel"></label><div class="g2"><label>Senha (mín. 6)<input name="pw" type="password" required minlength="6" autocomplete="new-password"></label><label>Confirmar senha<input name="pw2" type="password" required minlength="6" autocomplete="new-password"></label></div><div class="er" id="er"></div><button class="pri">Criar conta</button></form>`));
}
async function hash(s){
  try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('semar:'+s));
      return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
  catch(e){return btoa(unescape(encodeURIComponent('semar:'+s)))}
}
async function reg(e){
  e.preventDefault();
  const f=Object.fromEntries(new FormData(e.target)),er=$('#er'),em=f.email.trim().toLowerCase(),ph=f.phone.replace(/\D/g,'');
  if(f.pw!==f.pw2){er.textContent='As senhas não conferem.';return false}
  if(ph.length<10||ph.length>11){er.textContent='Informe o WhatsApp com DDD.';return false}
  const l=users();
  if(l.some(u=>u.email===em)){er.textContent='Este e-mail já está cadastrado.';return false}
  l.push({name:f.name.trim(),email:em,phone:ph,h:await hash(f.pw),addrs:[],at:new Date().toISOString()});
  sv('rnd_users',l);sv('rnd_ses',em);hdr();cm();toast('Conta criada! Bem-vindo(a).');return false;
}
async function login(e){
  e.preventDefault();
  const f=Object.fromEntries(new FormData(e.target));
  const u=users().find(x=>x.email===f.email.trim().toLowerCase());
  if(!u||u.h!==await hash(f.pw)){$('#er').textContent='E-mail ou senha incorretos.';return false}
  sv('rnd_ses',u.email);hdr();cm();toast('Olá, '+u.name.split(' ')[0]+'!');return false;
}
function out(){sv('rnd_ses','');hdr();cm();toast('Você saiu da conta.')}
function area(t){
  const u=me();if(!u)return auth('in');
  const tb=`<button class="x" onclick="cm()">✕</button><h3>Olá, ${esc(u.name.split(' ')[0])}</h3>
   <div class="tabs">${[['pedidos','Meus pedidos'],['end','Endereços'],['dados','Meus dados']]
     .map(x=>`<button class="${t==x[0]?'on':''}" onclick="area('${x[0]}')">${x[1]}</button>`).join('')}</div>`;
  let b='';
  if(t=='pedidos'){
    const o=ld('rnd_orders',[]).filter(x=>x.email===u.email).reverse();
    b = o.length ? o.map(x=>`<div class="card"><b>Pedido #${x.id}</b> • ${new Date(x.date).toLocaleString('pt-BR')}<br>
       ${x.items.map(i=>`${i.q}x ${esc(i.n)}`).join(', ')}<br>
       ${x.mode=='retirada'?'Retirada na loja':'Entrega: '+esc(x.addr)} • ${esc(x.pay)}
       <div class="rw t" style="margin-top:6px"><span>Total</span><span>${brl(x.total)}</span></div>
       <button class="lk" onclick="reorder(${x.id})">Repetir pedido</button></div>`).join('')
     : '<p class="emp">Você ainda não fez pedidos.</p>';
  }
  if(t=='end'){
    b = (u.addrs.length ? u.addrs.map((a,i)=>`<div class="card">📍 ${esc(a)} <button class="lk" style="float:right" onclick="delAd(${i})">excluir</button></div>`).join('')
       : '<p class="emp">Nenhum endereço salvo.</p>')+
       `<form class="fm" onsubmit="return newAd(event)"><label>Rua / Avenida<input name="r" required></label>
        <div class="g2"><label>Número<input name="n" required></label><label>Bairro<input name="b" required></label></div>
        <label>Complemento<input name="c"></label><button class="pri">Salvar endereço</button></form>`;
  }
  if(t=='dados'){
    b = `<div class="card"><b>${esc(u.name)}</b><br>${esc(u.email)}<br>WhatsApp: ${esc(u.phone)}</div>
         <button class="sec2" onclick="out()">Sair da conta</button>`;
  }
  op(tb+b);
}
const adS = f => `${f.r.trim()}, ${f.n.trim()}${f.c&&f.c.trim()?' - '+f.c.trim():''} - ${f.b.trim()}, Taubaté/SP`;
function newAd(e){
  e.preventDefault();
  const f=Object.fromEntries(new FormData(e.target)),l=users(),u=l.find(x=>x.email===ld('rnd_ses',''));
  u.addrs.push(adS(f));sv('rnd_users',l);area('end');return false;
}
function delAd(i){
  const l=users(),u=l.find(x=>x.email===ld('rnd_ses',''));
  u.addrs.splice(i,1);sv('rnd_users',l);area('end');
}
function reorder(id){
  const o=ld('rnd_orders',[]).find(x=>x.id===id);if(!o)return;
  o.items.forEach(i=>{if(P(i.id))cart[i.id]=(cart[i.id]||0)+i.q});
  sc();cm();dr(1);
}

/* ================= CHECKOUT ================= */
function fee(m){return m=='retirada'||sub()>=C.free?0:C.fee}
function checkout(){
  const u = me()||{name:'',phone:'',addrs:[],guest:1};
  if(sub()<C.min) return toast('Pedido mínimo: '+brl(C.min));
  dr(0);
  op(`<button class="x" onclick="cm()">✕</button><h3>Finalizar pedido</h3>
  <form class="fm" onsubmit="return pedido(event)">
  ${u.guest?'<label>Seu nome<input name="gname" required autocomplete="name"></label><label>Seu WhatsApp (com DDD)<input name="gphone" required inputmode="tel" placeholder="(12) 90000-0000" autocomplete="tel"></label>':''}
  <label>Como deseja receber?<select name="mode" id="md" onchange="ckt()"><option value="entrega">Entrega em casa</option><option value="retirada">Retirar na loja</option></select></label>
  <div id="ad" class="fm">
   ${u.addrs.length?`<label>Endereço<select name="sel" onchange="$('#na').style.display=this.value==''?'grid':'none'">${u.addrs.map((a,i)=>`<option value="${i}">${esc(a)}</option>`).join('')}<option value="">+ Novo endereço</option></select></label>`:''}
   <div id="na" class="fm" style="display:${u.addrs.length?'none':'grid'}">
     <label>Rua / Avenida<input name="r"></label>
     <div class="g2"><label>Número<input name="n"></label><label>Bairro<input name="b"></label></div>
     <label>Complemento<input name="c"></label>
   </div>
  </div>
  <label>Forma de pagamento<select name="pay" onchange="$('#tr').style.display=this.value=='Dinheiro'?'grid':'none'">
    <option>Pix</option><option>Cartão de crédito (na entrega)</option><option>Cartão de débito (na entrega)</option><option>Dinheiro</option></select></label>
  <label id="tr" style="display:none">Troco para quanto?<input name="troco" placeholder="Ex.: R$ 100,00"></label>
  <label>Observações<textarea name="obs" rows="2"></textarea></label>
  <div class="card" id="rs"></div><div class="er" id="er"></div>
  <button class="pri">Enviar pedido pelo WhatsApp</button></form>`);
  ckt();
}
function ckt(){
  const m=$('#md').value;
  $('#ad').style.display = m=='retirada'?'none':'grid';
  const f = fee(m);
  $('#rs').innerHTML = `<div class="rw"><span>Subtotal</span><span>${brl(sub())}</span></div>
   <div class="rw"><span>Entrega</span><span>${f?brl(f):'Grátis'}</span></div>
   <div class="rw t"><span>Total</span><span>${brl(sub()+f)}</span></div>`;
}
function pedido(e){
  e.preventDefault();
  const f=Object.fromEntries(new FormData(e.target)),u=me(),er=$('#er');let addr='';
  const nm=u?u.name:(f.gname||'').trim(),ph=u?u.phone:String(f.gphone||'').replace(/\D/g,'');
  if(!u&&(nm.length<3||ph.length<10||ph.length>11)){er.textContent='Informe seu nome e WhatsApp com DDD.';return false}
  if(f.mode=='entrega'){
    if(u&&f.sel!==undefined&&f.sel!==''){addr=u.addrs[+f.sel]}
    else{
      if(!(f.r&&f.n&&f.b&&f.r.trim()&&f.n.trim()&&f.b.trim())){er.textContent='Preencha rua, número e bairro.';return false}
      addr=adS(f);
      if(u){const l=users(),x=l.find(y=>y.email===u.email);if(!x.addrs.includes(addr)){x.addrs.push(addr);sv('rnd_users',l)}}
    }
  }
  const l=items(),fe=fee(f.mode),total=sub()+fe,all=ld('rnd_orders',[]),id=1000+all.length+1;
  const o = {id,email:u?u.email:'convidado',date:new Date().toISOString(),
    items:l.map(i=>({id:i.p.id,n:i.p.n,q:i.q,p:i.p.p})),sub:sub(),fee:fe,total,
    mode:f.mode,addr,pay:f.pay+(f.troco?' (troco p/ '+f.troco+')':''),obs:f.obs||''};
  all.push(o);sv('rnd_orders',all);cart={};sc();
  const msg = `*Pedido #${id} — Supermercados Semar*\nCliente: ${nm}\nWhatsApp: ${ph}\n\n`+
    o.items.map(i=>`${i.q}x ${i.n} — ${brl(i.p*i.q)}`).join('\n')+
    `\n\nSubtotal: ${brl(o.sub)}\nEntrega: ${fe?brl(fe):'Grátis'}\n*Total: ${brl(total)}*\n\n`+
    `${f.mode=='retirada'?'Retirada na loja':'Entrega: '+addr}\nPagamento: ${o.pay}${o.obs?'\nObs.: '+o.obs:''}`;
  const url = `https://api.whatsapp.com/send?phone=${C.wa}&text=${encodeURIComponent(msg)}`;
  window.open(url,'_blank');
  op(`<button class="x" onclick="cm()">✕</button><h3>✅ Pedido #${id} registrado!</h3>
   <p style="font-size:14px;margin-bottom:12px">Abrimos o WhatsApp com os dados do seu pedido. <b>Toque em enviar a mensagem</b> para que a loja receba.</p>
   <a class="pri" style="display:block" href="${url}" target="_blank" rel="noopener">Abrir WhatsApp novamente</a>
   ${u?'<button class="sec2" style="margin-top:8px" onclick="area(\'pedidos\')">Ver meus pedidos</button>':''}`);
  return false;
}

/* ================= NEWSLETTER ================= */
function news(e){
  e.preventDefault();
  const l=ld('rnd_news',[]),m=$('#ne').value.trim().toLowerCase();
  if(!l.includes(m)){l.push(m);sv('rnd_news',l)}
  $('#ne').value='';toast('Inscrito com sucesso! ✓');return false;
}

/* ================= INICIALIZAÇÃO ================= */
(function(){
  $('#addr').textContent = C.addr;
  $('#ph').textContent = C.phone;
  $('#f0').textContent = '📍 '+C.addr;
  $('#f1').textContent = '📞 '+C.phone;
  $('#cnpj').textContent = C.cnpj;
  $('#yr').textContent = new Date().getFullYear();
  $('#entr').textContent = `Taxa de ${brl(C.fee)} — grátis acima de ${brl(C.free)}. Pedido mínimo ${brl(C.min)}.`;

  const w = `https://api.whatsapp.com/send?phone=${C.wa}`;
  $('#waf').href = w; $('#wa2').href = w;
  const f2 = $('#f2'); f2.href = w; f2.textContent = '💬 '+C.waL;
  const ig = $('#fig'); ig.href = 'https://www.instagram.com/'+C.ig; ig.textContent = '📸 Instagram @'+C.ig;
  const fbv = $('#ffb'); fbv.href = 'https://www.facebook.com/'+C.fb; fbv.textContent = '👍 Facebook '+C.fb;
  const f3 = $('#f3'); f3.href = 'mailto:'+C.email; f3.textContent = '✉️ '+C.email;

  /* ===== Banner animado (GIF) — fallback em cadeia ===== */
  const GIF_FILE = 'e0984e0da683431c1215666ca6ea838693531174d3e4e72a18bcbf38afb61e51.gif';
  const GIF_SRC = [
    './' + GIF_FILE,                                                                     // 1) arquivo local (GitHub Pages)
    'https://cdn.jsdelivr.net/gh/tvvalenarede/supermercadosemar@main/' + GIF_FILE,       // 2) CDN jsDelivr (rápido + cache)
    RAW + GIF_FILE,                                                                      // 3) raw GitHub
    PH('Ofertas da semana','🛒')                                                         // 4) placeholder SVG
  ];
  const b = $('#banner');
  let bi = 0;
  b.loading  = 'eager';
  b.decoding = 'async';
  b.onerror = () => {
    bi++;
    if (bi >= GIF_SRC.length) { b.onerror = null; return; }
    b.src = GIF_SRC[bi];
  };
  b.src = GIF_SRC[0];

  /* Galerias */
  const ph = (f,t) => `<div class="ph"><img src="./${f}" alt="${t}" loading="lazy" onerror="onerr(this,'${f}','${t}')"><span>${t}</span></div>`;
  $('#g1').innerHTML = ph('RR1.png','Nossa loja')+ph('RR2.png','Variedade de produtos');
  $('#g2').innerHTML = ph('RR3.png','Atendimento')+ph('RR4.png','Seções da loja');

  const r5 = $('#rr5');
  r5.onerror = function(){onerr(this,'RR5.png','Semar')};
  r5.src = './RR5.png';

  /* Slider */
  const sl = [...document.querySelectorAll('.sl')],dt=[...document.querySelectorAll('.dots i')];let k=0;
  const go = n => {k=n;sl.forEach((s,i)=>{s.classList.toggle('on',i===k);dt[i].classList.toggle('on',i===k)})};
  dt.forEach((d,i)=>d.onclick=()=>go(i));
  setInterval(()=>go((k+1)%sl.length),6000);

  /* Módulos */
  chipsCid();lojasSec();nav();grid();sc();hdr();
})();
