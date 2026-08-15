/* ==========================================================================
   BUONA PASTELARIA ARTESANAL - LOGIC & APPLICATION ENGINE
   Rua Bento Gonçalves, 880 (esq. Mário Pezzi) • Centro, Caxias do Sul - RS
   ========================================================================== */

// Client Business Configuration (Official Telefone/WhatsApp: (54) 3208-3933)
const CLIENT_CONFIG = {
    name: 'Buona Pastelaria Artesanal',
    phoneFormatted: '(54) 3208-3933',
    whatsappNumber: '555432083933',
    pixKey: '30637779000111',
    address: 'Rua Bento Gonçalves, 880 (esq. com Rua Ver. Mário Pezzi) - Centro, Caxias do Sul - RS',
    deliveryFee: 5.00,
    hours: {
        // 0: Domingo, 1: Segunda, 2: Terça, 3: Quarta, 4: Quinta, 5: Sexta, 6: Sábado
        0: { open: 16, close: 22, name: 'Domingo' },
        1: { open: 11, close: 22, name: 'Segunda-feira' },
        2: { open: 11, close: 22, name: 'Terça-feira' },
        3: { open: 11, close: 22, name: 'Quarta-feira' },
        4: { open: 11, close: 22, name: 'Quinta-feira' },
        5: { open: 11, close: 23, name: 'Sexta-feira' },
        6: { open: 11, close: 23, name: 'Sábado' }
    }
};

// Local Custom High-Res Assets
const PASTEL_IMGS = {
    carne: 'assets/pastel_carne.png',
    queijo: 'assets/pastel_queijo.png',
    doce: 'assets/pastel_doce.png',
    fritas: 'assets/fritas.jpg',
    empanadas: 'assets/empanadas.jpeg',
    cesto: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80',
    cebola: 'https://images.unsplash.com/photo-1639024471283-03518883512d?auto=format&fit=crop&w=800&q=80',
    camarao: 'https://images.unsplash.com/photo-1559742811-822863646603?auto=format&fit=crop&w=800&q=80',
    cana: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=800&q=80',
    bebida: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=800&q=80'
};

// Menu Database Transcribed
const MENU_DATA = [
    // PASTÉIS SALGADOS TRADICIONAIS
    {
        id: 'bp1',
        title: 'Pastel de Carne com Ovo',
        category: 'salgados',
        description: 'Carne bovina de primeira moída e temperada na casa, pedaços de ovo cozido e orégano em massa crocante e sequinha.',
        badge: 'Mais Pedido',
        image: PASTEL_IMGS.carne,
        rating: '5.0',
        hasSizes: true,
        prices: { P: 12.90, G: 17.90 }
    },
    {
        id: 'bp2',
        title: 'Pastel de Carne com Muçarela',
        category: 'salgados',
        description: 'Carne moída farta e suculenta combinada com generosa camada de queijo muçarela derretido estalando de quente.',
        badge: 'Favorito',
        image: PASTEL_IMGS.carne,
        rating: '4.9',
        hasSizes: true,
        prices: { P: 12.90, G: 17.90 }
    },
    {
        id: 'bp3',
        title: 'Pastel de Presunto e Queijo',
        category: 'salgados',
        description: 'Clássico presunto selecionado com muçarela farta e orégano em massa dourada e pururuca.',
        image: PASTEL_IMGS.queijo,
        rating: '4.9',
        hasSizes: true,
        prices: { P: 12.90, G: 17.90 }
    },
    {
        id: 'bp4',
        title: 'Pastel de Queijo Muçarela Especial',
        category: 'salgados',
        description: 'Abundância de queijo muçarela derretido puxando fios, orégano selecionado e massa artesanal crocante.',
        badge: 'Clássico',
        image: PASTEL_IMGS.queijo,
        rating: '4.9',
        hasSizes: true,
        prices: { P: 12.90, G: 17.90 }
    },
    {
        id: 'bp5',
        title: 'Pastel de Frango com Catupiry',
        category: 'salgados',
        description: 'Peito de frango desfiado suculento e bem temperado com Catupiry original cremoso e cheiro-verde.',
        badge: 'Top Vendas',
        image: PASTEL_IMGS.queijo,
        rating: '5.0',
        hasSizes: true,
        prices: { P: 13.90, G: 18.90 }
    },
    {
        id: 'bp6',
        title: 'Pastel de Pizza Especial',
        category: 'salgados',
        description: 'Muçarela especial, presunto fatiado, rodelas de tomate fresco e toque especial de orégano da serra.',
        image: PASTEL_IMGS.queijo,
        rating: '4.8',
        hasSizes: true,
        prices: { P: 12.90, G: 17.90 }
    },
    {
        id: 'bp7',
        title: 'Pastel de Calabresa com Queijo',
        category: 'salgados',
        description: 'Linguiça calabresa defumada moída com muçarela derretida, cebola suave e temperos artesanais.',
        image: PASTEL_IMGS.carne,
        rating: '4.9',
        hasSizes: true,
        prices: { P: 12.90, G: 17.90 }
    },
    {
        id: 'bp8',
        title: 'Pastel de Palmito com Muçarela',
        category: 'salgados',
        description: 'Palmito macio em rodelas com muçarela farta e orégano em massa crocante e levinha.',
        image: PASTEL_IMGS.queijo,
        rating: '4.8',
        hasSizes: true,
        prices: { P: 13.90, G: 18.90 }
    },

    // PASTÉIS GOURMET & ESPECIAIS DA CASA
    {
        id: 'bg1',
        title: 'Pastel Buona Supremo',
        category: 'especiais',
        description: 'A joia da casa: carne moída nobre, bacon crocante em cubos, cheddar cremoso, ovo cozido picado e azeitonas pretas.',
        badge: 'Exclusivo Buona',
        image: PASTEL_IMGS.carne,
        rating: '5.0',
        hasSizes: true,
        prices: { P: 16.90, G: 22.90 }
    },
    {
        id: 'bg2',
        title: 'Pastel Quatro Queijos da Serra',
        category: 'especiais',
        description: 'Harmoniosa combinação de Muçarela de Caxias, Provolone defumado, Parmesão ralado e Catupiry genuíno.',
        badge: 'Gourmet',
        image: PASTEL_IMGS.queijo,
        rating: '4.9',
        hasSizes: true,
        prices: { P: 15.90, G: 21.90 }
    },
    {
        id: 'bg3',
        title: 'Pastel Gaúcho Campeiro',
        category: 'especiais',
        description: 'Carne de costela desfiada e cozida lentamente na cerveja preta, muçarela, bacon e cebola caramelizada.',
        badge: 'Especial Serra',
        image: PASTEL_IMGS.carne,
        rating: '5.0',
        hasSizes: true,
        prices: { P: 16.90, G: 22.90 }
    },
    {
        id: 'bg4',
        title: 'Pastel Strogonoff de Filé com Champignon',
        category: 'especiais',
        description: 'Cubos macios de carne bovina ao molho de strogonoff caseiro, champignon fatiado, muçarela e batata palha fininha.',
        image: PASTEL_IMGS.carne,
        rating: '4.9',
        hasSizes: true,
        prices: { P: 16.90, G: 22.90 }
    },
    {
        id: 'bg5',
        title: 'Pastel de Camarão Cremoso ao Catupiry',
        category: 'especiais',
        description: 'Camarões selecionados refogados no azeite de oliva e ervas finas com generosa camada de Catupiry original.',
        badge: 'Premium',
        image: PASTEL_IMGS.camarao,
        rating: '5.0',
        hasSizes: true,
        prices: { P: 19.90, G: 26.90 }
    },
    {
        id: 'bg6',
        title: 'Pastel Nordestino com Queijo Coalho',
        category: 'especiais',
        description: 'Carne seca desfiada e dessalgada artesanalmente com queijo coalho tostado e requeijão cremoso.',
        image: PASTEL_IMGS.carne,
        rating: '4.9',
        hasSizes: true,
        prices: { P: 16.90, G: 22.90 }
    },

    // PASTÉIS DOCES
    {
        id: 'bd1',
        title: 'Pastel de Chocolate com Morango',
        category: 'doces',
        description: 'Abundante recheio de chocolate nobre ao leite derretido com lâminas de morangos frescos picados na hora.',
        badge: 'Mais Pedido Doce',
        image: PASTEL_IMGS.doce,
        rating: '5.0',
        hasSizes: true,
        prices: { P: 13.90, G: 18.90 }
    },
    {
        id: 'bd2',
        title: 'Pastel Dois Amores Nobre',
        category: 'doces',
        description: 'O encontro perfeito de brigadeiro de chocolate preto artesanal com chocolate branco cremoso.',
        badge: 'Favorito',
        image: PASTEL_IMGS.doce,
        rating: '4.9',
        hasSizes: true,
        prices: { P: 13.90, G: 18.90 }
    },
    {
        id: 'bd3',
        title: 'Pastel de Banana com Canela e Doce de Leite',
        category: 'doces',
        description: 'Bananas fatiadas caramelizadas, canela em pó perfumada, doce de leite caseiro e muçarela derretida.',
        image: PASTEL_IMGS.doce,
        rating: '4.9',
        hasSizes: true,
        prices: { P: 12.90, G: 17.90 }
    },
    {
        id: 'bd4',
        title: 'Pastel Romeu & Julieta da Serra',
        category: 'doces',
        description: 'Tradicional combinação gaúcha de queijo muçarela farto e quente com goiabada cascão cremosa derretida.',
        image: PASTEL_IMGS.doce,
        rating: '4.8',
        hasSizes: true,
        prices: { P: 12.90, G: 17.90 }
    },
    {
        id: 'bd5',
        title: 'Pastel de Nutella com M&Ms Crocantes',
        category: 'doces',
        description: 'Nutella original cremosa abundante com confeitos crocantes de chocolate M&M coloridos.',
        badge: 'Delícia Kids',
        image: PASTEL_IMGS.doce,
        rating: '5.0',
        hasSizes: true,
        prices: { P: 15.90, G: 21.90 }
    },

    // PORÇÕES & PETISCOS
    {
        id: 'bpo1',
        title: 'Cesto de Mini Pastéis Mistos (12 unid)',
        category: 'porcoes',
        description: '12 mini pastéis crocantes nos sabores: carne, queijo, frango c/ catupiry e chocolate. Acompanha molho de alho da casa.',
        badge: 'Para Compartilhar',
        image: PASTEL_IMGS.cesto,
        rating: '5.0',
        hasSizes: false,
        price: 29.90
    },
    {
        id: 'bpo2',
        title: 'Batata Frita Especial com Queijo e Bacon',
        category: 'porcoes',
        description: '500g de batata frita super crocante e dourada coberta com muçarela derretida e cubos de bacon crocante.',
        badge: 'Crocante',
        image: PASTEL_IMGS.fritas,
        rating: '4.9',
        hasSizes: false,
        price: 26.90
    },
    {
        id: 'bpo3',
        title: 'Anéis de Cebola Onion Rings (12 unid)',
        category: 'porcoes',
        description: 'Cebolas selecionadas empanadas com crosta ultra crocante e sequinha. Acompanha molho rosé.',
        image: PASTEL_IMGS.cebola,
        rating: '4.8',
        hasSizes: false,
        price: 21.90
    },

    // BEBIDAS & CALDO DE CANA
    {
        id: 'bb1',
        title: 'Caldo de Cana Natural Geladinho (500ml)',
        category: 'bebidas',
        description: 'Garapa fresquinha moída na hora, servida estupidamente gelada.',
        badge: 'Tradição',
        image: PASTEL_IMGS.cana,
        rating: '5.0',
        hasSizes: false,
        price: 9.00
    },
    {
        id: 'bb2',
        title: 'Caldo de Cana c/ Limão ou Abacaxi (500ml)',
        category: 'bebidas',
        description: 'Moído na hora com fruta fresca selecionada. Refrescância sem igual para acompanhar seu pastel.',
        badge: 'Mais Pedido',
        image: PASTEL_IMGS.cana,
        rating: '5.0',
        hasSizes: false,
        price: 10.00
    },
    {
        id: 'bb3',
        title: 'Coca-Cola Original Lata (350ml)',
        category: 'bebidas',
        description: 'Lata de 350ml bem gelada.',
        image: PASTEL_IMGS.bebida,
        rating: '5.0',
        hasSizes: false,
        price: 6.50
    },
    {
        id: 'bb4',
        title: 'Guaraná Antarctica Lata (350ml)',
        category: 'bebidas',
        description: 'Lata de 350ml bem gelada.',
        image: PASTEL_IMGS.bebida,
        rating: '5.0',
        hasSizes: false,
        price: 6.50
    },
    {
        id: 'bb5',
        title: 'Coca-Cola Garrafa 2 Litros',
        category: 'bebidas',
        description: 'Garrafa pet 2L tamanho família.',
        image: PASTEL_IMGS.bebida,
        rating: '5.0',
        hasSizes: false,
        price: 14.00
    },
    {
        id: 'bb6',
        title: 'Cerveja Heineken Long Neck (330ml)',
        category: 'bebidas',
        description: 'Cerveja premium puro malte geladíssima para maiores de 18 anos.',
        image: PASTEL_IMGS.bebida,
        rating: '4.9',
        hasSizes: false,
        price: 11.00
    }
];

// App State Management
let cart = [];
let currentFilter = 'todos';
let searchQuery = '';
let selectedItemForModal = null;
let currentModalSize = 'G';

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    loadCartFromStorage();
    renderMenu();
    updateCartUI();
    checkBusinessHours();
    initEventListeners();
    initPWA();
    lucide.createIcons();

    // Fade out splash screen after animations finish
    const splash = document.getElementById('pwa-splash');
    if (splash) {
        setTimeout(() => {
            splash.classList.add('fade-out');
            setTimeout(() => splash.remove(), 700);
        }, 1100);
    }
});

// PWA Service Worker Registration
function initPWA() {
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('sw.js')
                .then(reg => console.log('SW Registered for Buona Pastelaria', reg.scope))
                .catch(err => console.log('SW Registration failed:', err));
        });
    }
}

// Business Hours Engine (Brasília Time Zone)
function checkBusinessHours() {
    const now = new Date();
    // Adjust to BRT (UTC-3)
    const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
    const brtDate = new Date(utc - (3 * 3600000));
    
    const day = brtDate.getDay();
    const hour = brtDate.getHours() + (brtDate.getMinutes() / 60);
    const schedule = CLIENT_CONFIG.hours[day];

    const statusBadge = document.getElementById('business-status');
    const statusText = document.getElementById('status-text');

    if (!statusBadge || !statusText) return;

    if (schedule && hour >= schedule.open && hour < schedule.close) {
        statusBadge.className = 'status-badge open';
        statusText.textContent = `Aberto agora • Fecha às ${schedule.close}:00`;
    } else {
        statusBadge.className = 'status-badge closed';
        if (schedule && hour < schedule.open) {
            statusText.textContent = `Fechado • Abre hoje às ${schedule.open}:00`;
        } else {
            statusText.textContent = 'Fechado no momento • Pedidos pelo WhatsApp';
        }
    }
}

// Render Menu Cards
function renderMenu() {
    const grid = document.getElementById('menu-grid');
    if (!grid) return;

    let filtered = MENU_DATA;

    if (currentFilter !== 'todos') {
        filtered = filtered.filter(item => item.category === currentFilter);
    }

    if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase().trim();
        filtered = filtered.filter(item => 
            item.title.toLowerCase().includes(query) ||
            item.description.toLowerCase().includes(query)
        );
    }

    if (filtered.length === 0) {
        grid.innerHTML = `
            <div class="empty-search" style="grid-column: 1/-1; text-align: center; padding: 48px 20px;">
                <i data-lucide="search-x" style="width: 48px; height: 48px; color: #94A3B8; margin-bottom: 12px;"></i>
                <h3 style="font-size: 1.2rem; color: #0F172A; margin-bottom: 6px;">Nenhum item encontrado</h3>
                <p style="color: #64748B; font-size: 0.9rem;">Tente buscar por outro sabor ou selecione uma categoria acima.</p>
            </div>
        `;
        lucide.createIcons();
        return;
    }

    grid.innerHTML = filtered.map(item => {
        const hasSizes = item.hasSizes;
        const defaultPrice = hasSizes ? item.prices.G : item.price;
        const priceDisplay = `R$ ${defaultPrice.toFixed(2).replace('.', ',')}`;

        return `
            <div class="menu-card" data-id="${item.id}">
                <div class="card-img-box" onclick="openItemModal('${item.id}')" style="cursor: pointer;">
                    <img src="${item.image}" alt="${item.title}" class="card-img" loading="lazy">
                    ${item.badge ? `<span class="card-badge">${item.badge}</span>` : ''}
                    <div class="card-rating">
                        <i data-lucide="star" style="width: 12px; height: 12px; fill: #FFC107;"></i>
                        <span>${item.rating}</span>
                    </div>
                </div>
                <div class="card-body">
                    <h3 class="card-title" onclick="openItemModal('${item.id}')" style="cursor: pointer;">${item.title}</h3>
                    <p class="card-desc">${item.description}</p>
                    
                    ${hasSizes ? `
                        <div class="size-selector" id="size-sel-${item.id}">
                            <button class="size-btn" onclick="setItemCardSize('${item.id}', 'P', ${item.prices.P})">
                                Médio (P) • R$ ${item.prices.P.toFixed(2).replace('.', ',')}
                            </button>
                            <button class="size-btn active" onclick="setItemCardSize('${item.id}', 'G', ${item.prices.G})">
                                Grande (G) • R$ ${item.prices.G.toFixed(2).replace('.', ',')}
                            </button>
                        </div>
                    ` : ''}

                    <div class="card-bottom">
                        <div class="card-price">
                            <span class="price-label">${hasSizes ? 'A partir de:' : 'Valor:'}</span>
                            <span class="price-value" id="price-val-${item.id}">${priceDisplay}</span>
                        </div>
                        <button class="btn-add-item" onclick="quickAddToCart('${item.id}')">
                            <i data-lucide="plus" style="width: 16px; height: 16px;"></i> Adicionar
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    lucide.createIcons();
}

// Switch Size on Card Directly
function setItemCardSize(itemId, size, price) {
    const container = document.getElementById(`size-sel-${itemId}`);
    if (container) {
        const buttons = container.querySelectorAll('.size-btn');
        buttons.forEach(btn => btn.classList.remove('active'));
        if (size === 'P') buttons[0].classList.add('active');
        if (size === 'G') buttons[1].classList.add('active');
    }
    const priceEl = document.getElementById(`price-val-${itemId}`);
    if (priceEl) {
        priceEl.textContent = `R$ ${price.toFixed(2).replace('.', ',')}`;
    }
}

// Quick Add To Cart from Card
function quickAddToCart(itemId) {
    const item = MENU_DATA.find(i => i.id === itemId);
    if (!item) return;

    if (item.hasSizes) {
        const container = document.getElementById(`size-sel-${itemId}`);
        let chosenSize = 'G';
        if (container) {
            const isPActive = container.querySelectorAll('.size-btn')[0].classList.contains('active');
            if (isPActive) chosenSize = 'P';
        }
        addToCart(item.id, chosenSize, 1, '');
    } else {
        addToCart(item.id, null, 1, '');
    }
}

// Open Item Details Modal
function openItemModal(itemId) {
    const item = MENU_DATA.find(i => i.id === itemId);
    if (!item) return;

    selectedItemForModal = item;
    currentModalSize = item.hasSizes ? 'G' : null;

    const modal = document.getElementById('item-modal');
    if (!modal) return;

    document.getElementById('modal-img').src = item.image;
    document.getElementById('modal-title').textContent = item.title;
    document.getElementById('modal-desc').textContent = item.description;
    document.getElementById('modal-qty').textContent = '1';
    document.getElementById('modal-obs').value = '';

    const sizesContainer = document.getElementById('modal-sizes-box');
    if (item.hasSizes) {
        sizesContainer.style.display = 'block';
        sizesContainer.innerHTML = `
            <label class="modal-label">Escolha o Tamanho do Pastel:</label>
            <div class="size-selector modal-size-sel">
                <button class="size-btn" id="m-size-p" onclick="selectModalSize('P')">
                    Médio (P) • R$ ${item.prices.P.toFixed(2).replace('.', ',')}
                </button>
                <button class="size-btn active" id="m-size-g" onclick="selectModalSize('G')">
                    Grande (G) • R$ ${item.prices.G.toFixed(2).replace('.', ',')}
                </button>
            </div>
        `;
    } else {
        sizesContainer.style.display = 'none';
    }

    updateModalTotalPrice();
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    lucide.createIcons();
}

function selectModalSize(size) {
    currentModalSize = size;
    const btnP = document.getElementById('m-size-p');
    const btnG = document.getElementById('m-size-g');
    if (btnP && btnG) {
        if (size === 'P') {
            btnP.classList.add('active');
            btnG.classList.remove('active');
        } else {
            btnG.classList.add('active');
            btnP.classList.remove('active');
        }
    }
    updateModalTotalPrice();
}

function changeModalQty(delta) {
    const qtyEl = document.getElementById('modal-qty');
    let qty = parseInt(qtyEl.textContent) + delta;
    if (qty < 1) qty = 1;
    if (qty > 50) qty = 50;
    qtyEl.textContent = qty;
    updateModalTotalPrice();
}

function updateModalTotalPrice() {
    if (!selectedItemForModal) return;
    const qty = parseInt(document.getElementById('modal-qty').textContent) || 1;
    let unitPrice = selectedItemForModal.hasSizes 
        ? selectedItemForModal.prices[currentModalSize] 
        : selectedItemForModal.price;
    const total = unitPrice * qty;
    document.getElementById('modal-total-btn-price').textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
}

function confirmModalAddToCart() {
    if (!selectedItemForModal) return;
    const qty = parseInt(document.getElementById('modal-qty').textContent) || 1;
    const obs = document.getElementById('modal-obs').value.trim();
    
    addToCart(selectedItemForModal.id, currentModalSize, qty, obs);
    closeItemModal();
}

function closeItemModal() {
    const modal = document.getElementById('item-modal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
    selectedItemForModal = null;
}

// Cart Core Operations
function addToCart(itemId, size, qty, obs) {
    const item = MENU_DATA.find(i => i.id === itemId);
    if (!item) return;

    const unitPrice = item.hasSizes ? item.prices[size] : item.price;
    const cartItemId = `${itemId}_${size || 'std'}_${obs || ''}`;

    const existingIndex = cart.findIndex(c => c.cartItemId === cartItemId);
    if (existingIndex > -1) {
        cart[existingIndex].qty += qty;
    } else {
        cart.push({
            cartItemId,
            id: item.id,
            title: item.title,
            size: size,
            unitPrice: unitPrice,
            qty: qty,
            obs: obs,
            image: item.image
        });
    }

    saveCartToStorage();
    updateCartUI();
    showToast(`🥟 ${qty}x ${item.title}${size ? ` (${size})` : ''} adicionado!`);
}

function updateItemQty(cartItemId, delta) {
    const index = cart.findIndex(c => c.cartItemId === cartItemId);
    if (index === -1) return;

    cart[index].qty += delta;
    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }

    saveCartToStorage();
    updateCartUI();
}

function clearCart() {
    if (cart.length === 0) return;
    if (confirm('Deseja limpar todos os itens do seu pedido?')) {
        cart = [];
        saveCartToStorage();
        updateCartUI();
        showToast('🗑️ Pedido esvaziado.');
    }
}

// Update Cart Visual State & Counters
function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = cart.reduce((sum, item) => sum + (item.unitPrice * item.qty), 0);

    // Update Header Badges & Floating Elements
    const badges = document.querySelectorAll('.cart-count');
    badges.forEach(b => b.textContent = totalItems);

    const clearBtns = document.querySelectorAll('.cart-clear-btn');
    clearBtns.forEach(b => {
        b.style.display = totalItems > 0 ? 'inline-flex' : 'none';
    });

    const floatBar = document.getElementById('floating-cart-bar');
    if (floatBar) {
        if (totalItems > 0) {
            floatBar.classList.add('visible');
            document.getElementById('float-cart-count').textContent = `${totalItems} ${totalItems === 1 ? 'item' : 'itens'}`;
            document.getElementById('float-cart-total').textContent = `R$ ${subtotal.toFixed(2).replace('.', ',')}`;
        } else {
            floatBar.classList.remove('visible');
        }
    }

    // Render Drawer Items
    const drawerList = document.getElementById('cart-items-list');
    const drawerEmpty = document.getElementById('cart-empty-state');
    const drawerCheckout = document.getElementById('cart-checkout-form');

    if (drawerList && drawerEmpty && drawerCheckout) {
        if (cart.length === 0) {
            drawerList.innerHTML = '';
            drawerEmpty.style.display = 'block';
            drawerCheckout.style.display = 'none';
        } else {
            drawerEmpty.style.display = 'none';
            drawerCheckout.style.display = 'block';

            drawerList.innerHTML = cart.map(item => `
                <div class="cart-drawer-item">
                    <img src="${item.image}" alt="${item.title}" class="drawer-item-img">
                    <div class="drawer-item-info">
                        <div class="drawer-item-header">
                            <span class="drawer-item-title">${item.title}</span>
                            <span class="drawer-item-price">R$ ${(item.unitPrice * item.qty).toFixed(2).replace('.', ',')}</span>
                        </div>
                        ${item.size ? `<span class="drawer-item-size">Tamanho: Pastel ${item.size} (${item.size === 'P' ? 'Médio' : 'Grande'})</span>` : ''}
                        ${item.obs ? `<span class="drawer-item-obs">Obs: ${item.obs}</span>` : ''}
                        <div class="drawer-qty-controls">
                            <button class="drawer-qty-btn" onclick="updateItemQty('${item.cartItemId}', -1)">-</button>
                            <span class="drawer-qty-val">${item.qty}</span>
                            <button class="drawer-qty-btn" onclick="updateItemQty('${item.cartItemId}', 1)">+</button>
                        </div>
                    </div>
                </div>
            `).join('');

            recalculateOrderTotals();
        }
    }

    lucide.createIcons();
}

// Recalculate Totals in Checkout Form
function recalculateOrderTotals() {
    const subtotal = cart.reduce((sum, item) => sum + (item.unitPrice * item.qty), 0);
    const isDelivery = document.getElementById('fulfillment-delivery')?.checked ?? true;
    const fee = isDelivery ? CLIENT_CONFIG.deliveryFee : 0;
    const total = subtotal + fee;

    const subEl = document.getElementById('summary-subtotal');
    const feeEl = document.getElementById('summary-fee');
    const totEl = document.getElementById('summary-total');

    if (subEl) subEl.textContent = `R$ ${subtotal.toFixed(2).replace('.', ',')}`;
    if (feeEl) feeEl.textContent = isDelivery ? `R$ ${fee.toFixed(2).replace('.', ',')}` : 'Grátis (Retirada)';
    if (totEl) totEl.textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
}

// Cart Drawer Open / Close
function openCartDrawer() {
    const drawer = document.getElementById('cart-drawer');
    const overlay = document.getElementById('cart-overlay');
    if (drawer && overlay) {
        drawer.classList.add('active');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeCartDrawer() {
    const drawer = document.getElementById('cart-drawer');
    const overlay = document.getElementById('cart-overlay');
    if (drawer && overlay) {
        drawer.classList.remove('active');
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Copy Pix Key with Dynamic Visual Feedback
function copyPixKey() {
    const key = CLIENT_CONFIG.pixKey;
    navigator.clipboard.writeText(key).then(() => {
        const btn = document.getElementById('btn-copy-pix');
        if (btn) {
            const originalHTML = btn.innerHTML;
            btn.style.background = '#10B981';
            btn.style.color = '#FFFFFF';
            btn.innerHTML = '<i data-lucide="check"></i> ✓ Chave Pix Copiada!';
            lucide.createIcons();
            setTimeout(() => {
                btn.style.background = '';
                btn.style.color = '';
                btn.innerHTML = originalHTML;
                lucide.createIcons();
            }, 2500);
        }
        showToast('✓ Chave Pix da Buona copiada com sucesso!');
    }).catch(() => {
        showToast(`Chave Pix: ${key}`);
    });
}

// Submit Order via WhatsApp Engine
function submitWhatsAppOrder() {
    if (cart.length === 0) {
        showToast('Seu carrinho está vazio!');
        return;
    }

    const name = document.getElementById('client-name')?.value.trim() || '';
    if (!name) {
        showToast('Por favor, informe seu Nome Completo.');
        document.getElementById('client-name')?.focus();
        return;
    }

    const isDelivery = document.getElementById('fulfillment-delivery')?.checked ?? true;
    const address = document.getElementById('client-address')?.value.trim() || '';
    
    if (isDelivery && !address) {
        showToast('Por favor, informe seu Endereço Completo para entrega.');
        document.getElementById('client-address')?.focus();
        return;
    }

    // Payment Info
    let paymentMethod = 'Pix';
    let changeInfo = '';
    const paymentRadio = document.querySelector('input[name="payment-method"]:checked');
    if (paymentRadio) {
        paymentMethod = paymentRadio.value;
        if (paymentMethod === 'Dinheiro') {
            const changeVal = document.getElementById('troco-valor')?.value.trim();
            if (changeVal) {
                changeInfo = ` (Troco para R$ ${changeVal})`;
            } else {
                changeInfo = ' (Não precisa de troco)';
            }
        }
    }

    const subtotal = cart.reduce((sum, item) => sum + (item.unitPrice * item.qty), 0);
    const fee = isDelivery ? CLIENT_CONFIG.deliveryFee : 0;
    const total = subtotal + fee;

    // Build Formatted WhatsApp Order Message
    let msg = `*🥟 NOVO PEDIDO - BUONA PASTELARIA*\n`;
    msg += `━━━━━━━━━━━━━━━━━━━━━━\n`;
    msg += `👤 *Cliente:* ${name}\n`;
    msg += `📍 *Tipo:* ${isDelivery ? '🛵 Entrega (Delivery)' : '🏪 Retirada no Balcão'}\n`;
    if (isDelivery) {
        msg += `🏠 *Endereço:* ${address}\n`;
    }
    msg += `💳 *Forma de Pagamento:* ${paymentMethod}${changeInfo}\n`;
    msg += `━━━━━━━━━━━━━━━━━━━━━━\n\n`;
    msg += `*ITENS DO PEDIDO:*\n`;

    cart.forEach((item, index) => {
        msg += `${index + 1}. *${item.qty}x ${item.title}*`;
        if (item.size) msg += ` (Pastel ${item.size})`;
        msg += ` — R$ ${(item.unitPrice * item.qty).toFixed(2).replace('.', ',')}\n`;
        if (item.obs) msg += `   _Obs: ${item.obs}_\n`;
    });

    msg += `\n━━━━━━━━━━━━━━━━━━━━━━\n`;
    msg += `Subtotal: R$ ${subtotal.toFixed(2).replace('.', ',')}\n`;
    if (isDelivery) {
        msg += `Taxa de Entrega: R$ ${fee.toFixed(2).replace('.', ',')}\n`;
    }
    msg += `*VALOR TOTAL: R$ ${total.toFixed(2).replace('.', ',')}*\n`;
    msg += `━━━━━━━━━━━━━━━━━━━━━━\n`;
    if (paymentMethod === 'Pix') {
        msg += `🔑 *Chave Pix (CNPJ):* ${CLIENT_CONFIG.pixKey}\n`;
        msg += `_Favor enviar o comprovante após a transferência._\n`;
    }
    msg += `_Pedido gerado via Canal Oficial Onira Flow_`;

    const encodedMsg = encodeURIComponent(msg);
    const waUrl = `https://wa.me/${CLIENT_CONFIG.whatsappNumber}?text=${encodedMsg}`;

    // Open WhatsApp
    window.open(waUrl, '_blank');
}

// Storage Helpers
function saveCartToStorage() {
    try {
        localStorage.setItem('buona_cart_data', JSON.stringify(cart));
    } catch (e) {
        console.warn('Storage not available:', e);
    }
}

function loadCartFromStorage() {
    try {
        const saved = localStorage.getItem('buona_cart_data');
        if (saved) {
            cart = JSON.parse(saved);
        }
    } catch (e) {
        cart = [];
    }
}

// Responsive Mobile Toast Engine
function showToast(message) {
    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        container.style.cssText = `
            position: fixed;
            bottom: 84px;
            left: 50%;
            transform: translateX(-50%);
            z-index: 999999;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 8px;
            pointer-events: none;
            width: 100%;
            max-width: 480px;
            padding: 0 16px;
            box-sizing: border-box;
        `;
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'toast-box';
    toast.style.cssText = `
        background: rgba(15, 23, 42, 0.95);
        backdrop-filter: blur(8px);
        color: #FFFFFF;
        border: 1px solid rgba(234, 88, 12, 0.4);
        padding: 10px 18px;
        border-radius: 12px;
        font-family: 'Plus Jakarta Sans', sans-serif;
        font-size: 0.88rem;
        font-weight: 600;
        box-shadow: 0 10px 25px rgba(0,0,0,0.35);
        max-width: calc(100vw - 32px);
        word-break: break-word;
        text-align: center;
        opacity: 0;
        transform: translateY(12px);
        transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    `;
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '1';
        toast.style.transform = 'translateY(0)';
    }, 20);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(-10px)';
        setTimeout(() => toast.remove(), 350);
    }, 2800);
}

// Event Listeners Setup
function initEventListeners() {
    // Category Filter Buttons
    const filterBtns = document.querySelectorAll('.category-filters .filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterBtns.forEach(b => b.classList.remove('active'));
            e.currentTarget.classList.add('active');
            currentFilter = e.currentTarget.getAttribute('data-category');
            renderMenu();
        });
    });

    // Search Input
    const searchInput = document.getElementById('menu-search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value;
            renderMenu();
        });
    }

    // Fulfillment Radio Toggle
    const fulfillmentRadios = document.querySelectorAll('input[name="fulfillment-type"]');
    fulfillmentRadios.forEach(radio => {
        radio.addEventListener('change', (e) => {
            const addressBox = document.getElementById('delivery-address-group');
            if (addressBox) {
                addressBox.style.display = e.target.value === 'delivery' ? 'block' : 'none';
            }
            recalculateOrderTotals();
        });
    });

    // Payment Radio Toggle (Show Troco field on Dinheiro)
    const paymentRadios = document.querySelectorAll('input[name="payment-method"]');
    paymentRadios.forEach(radio => {
        radio.addEventListener('change', (e) => {
            const trocoBox = document.getElementById('troco-group');
            const pixBox = document.getElementById('pix-info-group');
            if (trocoBox) {
                trocoBox.style.display = e.target.value === 'Dinheiro' ? 'block' : 'none';
            }
            if (pixBox) {
                pixBox.style.display = e.target.value === 'Pix' ? 'block' : 'none';
            }
        });
    });
}
