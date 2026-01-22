// Data Produk
const products = [
    { id: 1, name: "Midnight Velocity", price: 185, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80", desc: "Sleek navy finish with responsive technology." },
    { id: 2, name: "Gold Standard", price: 210, image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=600&q=80", desc: "Luxury meets performance." },
    { id: 3, name: "Cream Runner", price: 160, image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=600&q=80", desc: "Soft tones for a minimalist look." },
    { id: 4, name: "Neon Flux", price: 195, image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=600&q=80", desc: "Energy in every step." }
];

let cart = JSON.parse(localStorage.getItem('zzaq_cart')) || [];

// Navigasi
function navigateTo(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
    window.scrollTo(0, 0);
    
    if(pageId === 'cart') renderCart();
    if(pageId === 'products') renderProducts();
    if(pageId === 'home') renderFeatured();
}

// Mobile Menu
function toggleMenu() {
    document.getElementById('mobile-menu').classList.toggle('open');
}

function handleMobileNav(pageId) {
    toggleMenu();
    navigateTo(pageId);
}

// Render Produk di Halaman Produk
function renderProducts() {
    const grid = document.getElementById('products-grid');
    grid.innerHTML = products.map(p => `
        <div class="bg-white rounded-3xl p-4 shadow-sm border border-gray-100">
            <img src="${p.image}" class="w-full h-48 object-cover rounded-2xl">
            <div class="mt-4">
                <h4 class="font-display font-bold">${p.name}</h4>
                <p class="text-gray-500 font-bold">$${p.price}</p>
                <div class="mt-4 flex gap-2">
                    <button onclick="viewDetails(${p.id})" class="flex-1 border-2 border-primary py-2 rounded-xl text-xs font-bold transition">Details</button>
                    <button onclick="addToCart(${p.id})" class="bg-accent text-primary px-3 rounded-xl"><i data-lucide="plus" class="w-4 h-4"></i></button>
                </div>
            </div>
        </div>
    `).join('');
    lucide.createIcons();
}

// Render Produk Pilihan di Home
function renderFeatured() {
    const grid = document.getElementById('featured-grid');
    grid.innerHTML = products.slice(0, 3).map(p => `
        <div class="bg-white rounded-3xl p-6 shadow-md">
            <img src="${p.image}" class="w-full h-48 object-cover rounded-2xl mb-4">
            <h4 class="font-display font-bold text-xl">${p.name}</h4>
            <p class="text-accent font-bold">$${p.price}</p>
            <button onclick="addToCart(${p.id})" class="w-full mt-4 bg-primary text-white py-3 rounded-xl font-bold">Add to Cart</button>
        </div>
    `).join('');
}

// Detail Produk
function viewDetails(id) {
    const p = products.find(x => x.id === id);
    document.getElementById('detail-content').innerHTML = `
        <div class="flex-1"><img src="${p.image}" class="w-full rounded-2xl"></div>
        <div class="flex-1 space-y-6">
            <h2 class="text-3xl font-display font-bold">${p.name}</h2>
            <p class="text-2xl font-bold text-accent">$${p.price}</p>
            <p class="text-gray-600">${p.desc}</p>
            <button onclick="addToCart(${p.id})" class="w-full bg-primary text-white py-4 rounded-xl font-bold">Add to Bag</button>
        </div>
    `;
    navigateTo('product-detail');
}

// Keranjang
function addToCart(id) {
    const p = products.find(x => x.id === id);
    const exists = cart.find(x => x.id === id);
    if(exists) exists.qty++;
    else cart.push({...p, qty: 1});
    updateCart();
    alert("Berhasil ditambah ke keranjang!");
}

function updateCart() {
    localStorage.setItem('zzaq_cart', JSON.stringify(cart));
    document.getElementById('cart-count').innerText = cart.reduce((a, b) => a + b.qty, 0);
}

function renderCart() {
    const container = document.getElementById('cart-items');
    if(cart.length === 0) {
        container.innerHTML = "<p class='text-center py-10'>Keranjang kosong.</p>";
        document.getElementById('cart-summary').classList.add('hidden');
    } else {
        document.getElementById('cart-summary').classList.remove('hidden');
        let total = 0;
        container.innerHTML = cart.map((item, i) => {
            total += item.price * item.qty;
            return `
                <div class="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm">
                    <img src="${item.image}" class="w-16 h-16 object-cover rounded-lg">
                    <div class="flex-1"><h4 class="font-bold">${item.name}</h4><p>$${item.price}</p></div>
                    <div class="flex items-center gap-2">
                        <button onclick="changeQty(${i},-1)" class="w-6 h-6 bg-gray-100 rounded-full">-</button>
                        <span>${item.qty}</span>
                        <button onclick="changeQty(${i},1)" class="w-6 h-6 bg-gray-100 rounded-full">+</button>
                    </div>
                </div>
            `;
        }).join('');
        document.getElementById('cart-total').innerText = `$${total}`;
    }
}

function changeQty(index, delta) {
    cart[index].qty += delta;
    if(cart[index].qty < 1) cart.splice(index, 1);
    updateCart();
    renderCart();
}

// Checkout
document.getElementById('checkout-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert("Order berhasil! Terima kasih.");
    cart = []; updateCart(); navigateTo('home');
});

// Jalankan saat pertama kali dibuka
window.onload = () => { 
    lucide.createIcons(); 
    updateCart(); 
    renderFeatured(); 
}