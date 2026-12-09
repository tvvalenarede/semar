/* =========================================================
   MEDIDAS DE SEGURANÇA (ANTI-CÓPIA)
   ========================================================= */
// 1. Bloquear atalhos de teclado (F12, Ctrl+U, Ctrl+Shift+I, Ctrl+S, Ctrl+C fora de inputs)
document.addEventListener('keydown', function(e) {
    // Permite copiar e colar apenas dentro dos inputs de formulário
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

    // F12
    if (e.key === 'F12') {
        e.preventDefault();
        return false;
    }
    
    // Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+Shift+C (Ferramentas de Desenvolvedor)
    if (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'J' || e.key === 'C')) {
        e.preventDefault();
        return false;
    }

    // Ctrl+U (Ver código fonte)
    if (e.ctrlKey && e.key === 'u') {
        e.preventDefault();
        return false;
    }

    // Ctrl+S (Salvar página)
    if (e.ctrlKey && e.key === 's') {
        e.preventDefault();
        return false;
    }

    // Ctrl+C (Copiar) e Ctrl+A (Selecionar Tudo)
    if (e.ctrlKey && (e.key === 'c' || e.key === 'a')) {
        e.preventDefault();
        return false;
    }
});

// 2. Bloquear arrastar imagens
document.addEventListener('dragstart', function(e) {
    if (e.target.nodeName.toUpperCase() === 'IMG') {
        e.preventDefault();
        return false;
    }
});


/* =========================================================
   CONFIGURAÇÕES E PRODUTOS (50)
   ========================================================= */
const WHATSAPP_NUMBER = '5512997690407';

const CATEGORIES = [
    { id:'hortifruti', name:'Hortifruti', emoji:'🥬', desc:'Frutas e legumes' },
    { id:'acougue',    name:'Açougue',    emoji:'🥩', desc:'Carnes e aves' },
    { id:'padaria',    name:'Padaria',    emoji:'🥖', desc:'Pães e bolos' },
    { id:'mercearia',  name:'Mercearia',  emoji:'🛍️', desc:'Grãos e enlatados' },
    { id:'laticinios', name:'Laticínios', emoji:'🧀', desc:'Leite e queijos' },
    { id:'bebidas',    name:'Bebidas',    emoji:'🥤', desc:'Sucos e refrigerantes' },
    { id:'limpeza',    name:'Limpeza',    emoji:'🧴', desc:'Sabão e detergente' }
];

const PRODUCTS = [
    { id:1,  cat:'hortifruti', name:'Maçã Gala', emoji:'🍎', price:9.90, old:12.90, unit:'kg', img:'BABA.png', tag:'promo' },
    { id:2,  cat:'hortifruti', name:'Banana Prata', emoji:'🍌', price:5.99, old:null, unit:'kg', img:'BABA.png', tag:null },
    { id:3,  cat:'hortifruti', name:'Laranja Pera', emoji:'🍊', price:4.50, old:null, unit:'kg', img:'BABA.png', tag:null },
    { id:4,  cat:'hortifruti', name:'Uva Rubi', emoji:'🍇', price:8.90, old:10.50, unit:'kg', img:'BABA.png', tag:'promo' },
    { id:5,  cat:'hortifruti', name:'Morango Bandeja', emoji:'🍓', price:7.90, old:null, unit:'un', img:'BABA.png', tag:null },
    { id:6,  cat:'hortifruti', name:'Abacaxi Pérola', emoji:'🍍', price:6.99, old:null, unit:'un', img:'BABA.png', tag:null },
    { id:7,  cat:'hortifruti', name:'Coco Seco', emoji:'🥥', price:4.99, old:null, unit:'un', img:'BABA.png', tag:null },
    { id:8,  cat:'hortifruti', name:'Manga Palmer', emoji:'🥭', price:5.49, old:null, unit:'kg', img:'BABA.png', tag:null },
    { id:9,  cat:'hortifruti', name:'Pêssego', emoji:'🍑', price:12.90, old:null, unit:'kg', img:'BABA.png', tag:null },
    { id:10, cat:'hortifruti', name:'Tomate Italiano', emoji:'🍅', price:7.90, old:9.50, unit:'kg', img:'BABA.png', tag:'promo' },
    { id:11, cat:'acougue', name:'Frango Inteiro', emoji:'🍗', price:12.90, old:15.90, unit:'kg', img:'BABA.png', tag:'promo' },
    { id:12, cat:'acougue', name:'Costela Bovina', emoji:'🍖', price:34.90, old:null, unit:'kg', img:'BABA.png', tag:null },
    { id:13, cat:'acougue', name:'Picanha Premium', emoji:'🥩', price:79.90, old:89.90, unit:'kg', img:'BABA.png', tag:'promo' },
    { id:14, cat:'acougue', name:'Bacon em Fatias', emoji:'🥓', price:24.90, old:null, unit:'kg', img:'BABA.png', tag:null },
    { id:15, cat:'acougue', name:'Linguiça Toscana', emoji:'🌭', price:21.90, old:null, unit:'kg', img:'BABA.png', tag:null },
    { id:16, cat:'acougue', name:'Filé de Tilápia', emoji:'🐟', price:39.90, old:null, unit:'kg', img:'BABA.png', tag:null },
    { id:17, cat:'acougue', name:'Camarão Médio', emoji:'🦐', price:59.90, old:null, unit:'kg', img:'BABA.png', tag:'new' },
    { id:18, cat:'acougue', name:'Coxa de Frango', emoji:'🍗', price:11.90, old:null, unit:'kg', img:'BABA.png', tag:null },
    { id:19, cat:'acougue', name:'Carne Moída', emoji:'🥩', price:29.90, old:null, unit:'kg', img:'BABA.png', tag:null },
    { id:20, cat:'acougue', name:'Bife de Alcatra', emoji:'🥩', price:49.90, old:59.90, unit:'kg', img:'BABA.png', tag:'promo' },
    { id:21, cat:'padaria', name:'Pão de Forma', emoji:'🍞', price:7.29, old:null, unit:'un', img:'BABA.png', tag:null },
    { id:22, cat:'padaria', name:'Pão Francês', emoji:'🥖', price:14.90, old:null, unit:'kg', img:'BABA.png', tag:null },
    { id:23, cat:'padaria', name:'Croissant', emoji:'🥐', price:8.50, old:null, unit:'un', img:'BABA.png', tag:'new' },
    { id:24, cat:'padaria', name:'Bolo de Chocolate', emoji:'🎂', price:29.90, old:null, unit:'un', img:'BABA.png', tag:null },
    { id:25, cat:'padaria', name:'Biscoito Recheado', emoji:'🍪', price:2.99, old:null, unit:'un', img:'BABA.png', tag:null },
    { id:26, cat:'padaria', name:'Rosquinha de Coco', emoji:'🍩', price:4.50, old:null, unit:'un', img:'BABA.png', tag:null },
    { id:27, cat:'padaria', name:'Sonho de Creme', emoji:'🥯', price:5.00, old:null, unit:'un', img:'BABA.png', tag:null },
    { id:28, cat:'padaria', name:'Torta de Frango', emoji:'🥧', price:15.90, old:null, unit:'un', img:'BABA.png', tag:null },
    { id:29, cat:'padaria', name:'Pão de Queijo', emoji:'🧀', price:12.90, old:null, unit:'kg', img:'BABA.png', tag:null },
    { id:30, cat:'padaria', name:'Torrada Integral', emoji:'🍞', price:6.49, old:null, unit:'un', img:'BABA.png', tag:null },
    { id:31, cat:'mercearia', name:'Arroz Tipo 1 5kg', emoji:'🍚', price:24.90, old:29.90, unit:'un', img:'BABA.png', tag:'promo' },
    { id:32, cat:'mercearia', name:'Feijão Carioca 1kg', emoji:'🫘', price:7.49, old:8.99, unit:'un', img:'BABA.png', tag:'promo' },
    { id:33, cat:'mercearia', name:'Macarrão Espaguete', emoji:'🍝', price:3.99, old:null, unit:'un', img:'BABA.png', tag:null },
    { id:34, cat:'mercearia', name:'Molho de Tomate', emoji:'🥫', price:2.79, old:null, unit:'un', img:'BABA.png', tag:null },
    { id:35, cat:'mercearia', name:'Sal Refinado 1kg', emoji:'🧂', price:2.49, old:null, unit:'un', img:'BABA.png', tag:null },
    { id:36, cat:'mercearia', name:'Açúcar Refinado', emoji:'🍬', price:4.49, old:null, unit:'un', img:'BABA.png', tag:null },
    { id:37, cat:'mercearia', name:'Café Torrado 500g', emoji:'☕', price:16.90, old:19.90, unit:'un', img:'BABA.png', tag:'promo' },
    { id:38, cat:'mercearia', name:'Óleo de Soja 900ml', emoji:'🫗', price:6.79, old:7.99, unit:'un', img:'BABA.png', tag:'promo' },
    { id:39, cat:'laticinios', name:'Leite Integral 1L', emoji:'🥛', price:4.99, old:5.99, unit:'un', img:'BABA.png', tag:'promo' },
    { id:40, cat:'laticinios', name:'Queijo Mussarela', emoji:'🧀', price:39.90, old:null, unit:'kg', img:'BABA.png', tag:null },
    { id:41, cat:'laticinios', name:'Ovos Brancos Dúzia', emoji:'🥚', price:9.90, old:null, unit:'dz', img:'BABA.png', tag:null },
    { id:42, cat:'laticinios', name:'Manteiga 200g', emoji:'🧈', price:12.90, old:null, unit:'un', img:'BABA.png', tag:null },
    { id:43, cat:'bebidas', name:'Refrigerante Cola 2L', emoji:'🥤', price:8.99, old:null, unit:'un', img:'BABA.png', tag:null },
    { id:44, cat:'bebidas', name:'Cerveja Lata 350ml', emoji:'🍺', price:3.99, old:4.49, unit:'un', img:'BABA.png', tag:'promo' },
    { id:45, cat:'bebidas', name:'Vinho Tinto Seco', emoji:'🍷', price:34.90, old:45.00, unit:'un', img:'BABA.png', tag:'promo' },
    { id:46, cat:'bebidas', name:'Água Mineral 1,5L', emoji:'💧', price:2.49, old:null, unit:'un', img:'BABA.png', tag:null },
    { id:47, cat:'bebidas', name:'Suco de Uva 1L', emoji:'🧃', price:7.49, old:null, unit:'un', img:'BABA.png', tag:null },
    { id:48, cat:'limpeza', name:'Detergente 500ml', emoji:'🧴', price:2.49, old:3.29, unit:'un', img:'BABA.png', tag:'promo' },
    { id:49, cat:'limpeza', name:'Sabão em Pó 1kg', emoji:'🧺', price:12.90, old:null, unit:'un', img:'BABA.png', tag:null },
    { id:50, cat:'limpeza', name:'Papel Higiênico 12un', emoji:'🧻', price:18.90, old:null, unit:'un', img:'BABA.png', tag:null }
];

/* =========================================================
   ESTADO E VARIÁVEIS
   ========================================================= */
const STORAGE_KEY = 'semar_cart_v1';
let cart = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
let currentCategory = 'todos';
let currentSearch = '';

const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);
const fmt = (v) => v.toLocaleString('pt-BR', { style:'currency', currency:'BRL' });
const searchInput = $('#searchInput');
const searchClear = $('#searchClear');

/* =========================================================
   RENDERIZAÇÃO DE PRODUTOS
   ========================================================= */
function renderProducts(){
    const grid = $('#productGrid');
    let list = PRODUCTS;

    if (currentCategory !== 'todos') {
        list = list.filter(p => p.cat === currentCategory);
    }
    const q = currentSearch.trim().toLowerCase();
    if (q) {
        list = list.filter(p => p.name.toLowerCase().includes(q));
    }

    if (list.length === 0) {
        grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:60px 20px;color:var(--gray-500)"><div style="font-size:3rem;opacity:.4">🔍</div><p style="margin-top:12px;font-weight:700">Nenhum produto encontrado</p><a href="#" onclick="event.preventDefault();showAll()" style="color:var(--red-700);font-weight:700">Ver todos</a></div>`;
        return;
    }

    grid.innerHTML = list.map(p => {
        const inCart = cart.find(i => i.id === p.id);
        const tagHTML = p.tag === 'promo' ? '<span class="product-tag">Oferta</span>' 
                      : p.tag === 'new'   ? '<span class="product-tag" style="background:var(--blue-700)">Novo</span>' : '';

        return `
        <article class="product">
            ${tagHTML}
            <div class="product-media">
                <span class="emoji-fallback">${p.emoji}</span>
                <img src="${p.img}" alt="${p.name}" onerror="this.style.display='none'">
            </div>
            <div class="product-info">
                <span class="product-cat">${catName(p.cat)}</span>
                <h3 class="product-name">${p.name}</h3>
                <span class="product-unit">${p.unit}</span>
                <div class="product-price-row">
                    <span class="product-price">${fmt(p.price)}</span>
                    ${p.old ? `<span class="product-old">${fmt(p.old)}</span>` : ''}
                </div>
                <div class="product-actions">
                    <button class="add-btn ${inCart ? 'added' : ''}" onclick="addToCart(${p.id})">
                        ${inCart ? '✓ No carrinho' : '🛒 Adicionar'}
                    </button>
                </div>
            </div>
        </article>`;
    }).join('');
}

function catName(id){
    const c = CATEGORIES.find(x => x.id === id);
    return c ? c.name : '';
}

/* =========================================================
   FILTROS E BUSCA
   ========================================================= */
function showAll(){
    currentCategory = 'todos'; currentSearch = ''; searchInput.value = '';
    searchClear.classList.remove('show');
    $$('.cat-btn').forEach(b => b.classList.toggle('active', b.dataset.cat === 'todos'));
    renderProducts();
}

function filterCategory(id){
    currentCategory = id; currentSearch = ''; searchInput.value = '';
    searchClear.classList.remove('show');
    $$('.cat-btn').forEach(b => b.classList.toggle('active', b.dataset.cat === id));
    renderProducts();
    document.getElementById('produtos').scrollIntoView({ behavior:'smooth', block:'start' });
}

searchInput.addEventListener('input', () => {
    searchClear.classList.toggle('show', searchInput.value.length > 0);
    currentSearch = searchInput.value;
    currentCategory = 'todos';
    $$('.cat-btn').forEach(b => b.classList.toggle('active', b.dataset.cat === 'todos'));
    renderProducts();
});

searchClear.addEventListener('click', () => {
    searchInput.value = ''; searchClear.classList.remove('show');
    showAll(); searchInput.focus();
});

$$('.cat-btn').forEach(btn => {
    btn.addEventListener('click', () => filterCategory(btn.dataset.cat));
});

$('#seeAllBtn').addEventListener('click', (e) => { e.preventDefault(); showAll(); });

/* =========================================================
   CARRINHO
   ========================================================= */
function addToCart(id){
    const product = PRODUCTS.find(p => p.id === id);
    if (!product) return;
    const existing = cart.find(i => i.id === id);
    if (existing) existing.qty += 1;
    else cart.push({ id, name:product.name, emoji:product.emoji, price:product.price, unit:product.unit, img:product.img, qty:1 });
    persist();
    updateCartUI();
    renderProducts();
    toast(`✓ ${product.name} adicionado!`);
}

function removeFromCart(id){
    cart = cart.filter(i => i.id !== id);
    persist(); updateCartUI(); renderProducts();
}

function changeQty(id, delta){
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) { removeFromCart(id); return; }
    persist(); updateCartUI(); renderProducts();
}

function persist(){ localStorage.setItem(STORAGE_KEY, JSON.stringify(cart)); }
function cartTotal(){ return cart.reduce((s, i) => s + i.price * i.qty, 0); }
function cartCount(){ return cart.reduce((s, i) => s + i.qty, 0); }

function updateCartUI(){
    const count = cartCount();
    const countEl = $('#cartCount');
    countEl.textContent = count;
    countEl.classList.toggle('show', count > 0);

    const itemsEl = $('#cartItems');
    if (cart.length === 0) {
        itemsEl.innerHTML = `<div class="cart-empty"><div class="emoji">🛒</div><p style="font-weight:700">Seu carrinho está vazio</p><p style="font-size:.85rem">Adicione produtos para continuar</p></div>`;
    } else {
        itemsEl.innerHTML = cart.map(i => `
            <div class="cart-item">
                <div class="cart-item-media">
                    <span class="emoji-fallback" style="font-size:1.5rem;">${i.emoji}</span>
                    <img src="${i.img}" onerror="this.style.display='none'">
                </div>
                <div class="cart-item-info">
                    <strong>${i.name}</strong>
                    <small>${i.unit}</small>
                    <div class="cart-item-price">${fmt(i.price * i.qty)}</div>
                    <div class="qty-ctrl">
                        <button onclick="changeQty(${i.id}, -1)">−</button>
                        <span>${i.qty}</span>
                        <button onclick="changeQty(${i.id}, 1)">+</button>
                    </div>
                </div>
                <button class="remove" onclick="removeFromCart(${i.id})">✕</button>
            </div>
        `).join('');
    }
    $('#cartTotal').textContent = fmt(cartTotal());
    $('#checkoutBtn').disabled = cart.length === 0;
}

/* =========================================================
   CHECKOUT WHATSAPP
   ========================================================= */
$('#checkoutBtn').addEventListener('click', () => {
    if (cart.length === 0) return;
    const user = getLoggedUser();
    let msg = '🛒 *Novo pedido - Semar Supermercados*\n\n';

    if(user) {
        msg += `👤 *Cliente:* ${user.name}\n📧 *Email:* ${user.email}\n\n`;
    }

    msg += '*Itens:*\n';
    cart.forEach((i, idx) => {
        msg += `${idx+1}. ${i.qty}x ${i.name} (${i.unit}) = ${fmt(i.price*i.qty)}\n`;
    });
    msg += `\n*Total: ${fmt(cartTotal())}*\n\n📍 *Endereço de entrega:*\n(nome, rua, número, bairro)\n\n💳 *Forma de pagamento:*\n(Pix, cartão ou dinheiro)`;

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
});

/* =========================================================
   SISTEMA DE LOGIN E CADASTRO (localStorage)
   ========================================================= */
function getUsers() { return JSON.parse(localStorage.getItem('semar_users') || '[]'); }
function saveUsers(users) { localStorage.setItem('semar_users', JSON.stringify(users)); }
function getLoggedUser() { return JSON.parse(localStorage.getItem('semar_logged_user') || 'null'); }

function abrirLogin() {
    $('#authModal').classList.add('show');
    const user = getLoggedUser();
    if(user) {
        $('#formLogin').style.display = 'none';
        $('#formRegister').style.display = 'none';
        $('#userProfile').style.display = 'block';
        $('#profileName').textContent = user.name;
        $('.auth-header').style.display = 'none';
    } else {
        $('#formLogin').style.display = 'block';
        $('#formRegister').style.display = 'none';
        $('#userProfile').style.display = 'none';
        $('.auth-header').style.display = 'flex';
    }
}

function fecharLogin() {
    $('#authModal').classList.remove('show');
}

function mudarAba(aba) {
    if(aba === 'login') {
        $('#formLogin').style.display = 'block';
        $('#formRegister').style.display = 'none';
        $('#tabLoginBtn').classList.add('active');
        $('#tabRegisterBtn').classList.remove('active');
    } else {
        $('#formLogin').style.display = 'none';
        $('#formRegister').style.display = 'block';
        $('#tabLoginBtn').classList.remove('active');
        $('#tabRegisterBtn').classList.add('active');
    }
}

function fazerCadastro(e) {
    e.preventDefault();
    const name = $('#regName').value;
    const email = $('#regEmail').value;
    const pass = $('#regPassword').value;
    const errorEl = $('#regError');

    let users = getUsers();
    if(users.find(u => u.email === email)) {
        errorEl.textContent = "Este e-mail já está cadastrado!";
        return;
    }

    users.push({ name, email, pass });
    saveUsers(users);
    localStorage.setItem('semar_logged_user', JSON.stringify({ name, email }));
    atualizarUIUsuario();
    fecharLogin();
    toast('✓ Conta criada com sucesso!');
}

function fazerLogin(e) {
    e.preventDefault();
    const email = $('#loginEmail').value;
    const pass = $('#loginPassword').value;
    const errorEl = $('#loginError');

    let users = getUsers();
    const user = users.find(u => u.email === email && u.pass === pass);

    if(user) {
        localStorage.setItem('semar_logged_user', JSON.stringify({ name: user.name, email: user.email }));
        atualizarUIUsuario();
        fecharLogin();
        toast(`Bem-vindo de volta, ${user.name}!`);
    } else {
        errorEl.textContent = "E-mail ou senha incorretos.";
    }
}

function fazerLogout() {
    localStorage.removeItem('semar_logged_user');
    atualizarUIUsuario();
    fecharLogin();
    toast('Você saiu da conta.');
}

function atualizarUIUsuario() {
    const user = getLoggedUser();
    const display = $('#userNameDisplay');
    if(user) {
        display.textContent = user.name.split(' ')[0];
        display.style.color = 'var(--red-700)';
    } else {
        display.textContent = 'Entrar';
        display.style.color = 'var(--gray-700)';
    }
}

/* =========================================================
   CONTROLE DE UI (DRAWER, TOAST)
   ========================================================= */
const drawer = $('#cartDrawer'), overlay = $('#overlay');
function openCart(){ drawer.classList.add('open'); overlay.classList.add('show'); document.body.style.overflow = 'hidden'; }
function closeCart(){ drawer.classList.remove('open'); overlay.classList.remove('show'); document.body.style.overflow = ''; }
$('#openCart').addEventListener('click', openCart);
$('#closeCart').addEventListener('click', closeCart);
overlay.addEventListener('click', closeCart);
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeCart(); fecharLogin(); } });

function toast(text){
    const wrap = $('#toastWrap');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = text;
    wrap.appendChild(el);
    setTimeout(() => {
        el.style.transition = 'opacity .3s'; el.style.opacity = '0';
        setTimeout(() => el.remove(), 300);
    }, 2200);
}

/* INIT */
renderProducts();
updateCartUI();
atualizarUIUsuario();
