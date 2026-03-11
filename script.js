// // --- 1. АВТОРИЗАЦИЯ ---
// function switchAuth(type) {
//     document.getElementById('regForm').classList.toggle('hidden', type === 'log');
//     document.getElementById('logForm').classList.toggle('hidden', type === 'reg');
//     document.getElementById('tabReg').className = type === 'reg' ? "flex-1 py-3 rounded-xl font-bold bg-white shadow-sm" : "flex-1 py-3 rounded-xl font-bold text-slate-500";
//     document.getElementById('tabLog').className = type === 'log' ? "flex-1 py-3 rounded-xl font-bold bg-white shadow-sm" : "flex-1 py-3 rounded-xl font-bold text-slate-500";
// }

// document.getElementById('regForm').onsubmit = (e) => {
//     e.preventDefault();
//     const user = {
//         name: document.getElementById('rName').value,
//         email: document.getElementById('rEmail').value,
//         pass: document.getElementById('rPass').value
//     };
//     localStorage.setItem(user.email, JSON.stringify(user));
//     alert("Тіркелу сәтті! Енді кіріңіз.");
//     switchAuth('log');
// };

// document.getElementById('logForm').onsubmit = (e) => {
//     e.preventDefault();
//     const email = document.getElementById('lEmail').value;
//     const pass = document.getElementById('lPass').value;
//     const saved = JSON.parse(localStorage.getItem(email));

//     if(saved && saved.pass === pass) {
//         document.getElementById('authScreen').classList.add('hidden');
//         document.getElementById('mainApp').classList.remove('hidden');
//         document.getElementById('userName').innerText = saved.name;
//     } else {
//         alert("Қате! Email немесе құпия сөз дұрыс емес.");
//     }
// };

// // --- 2. ТАУАРЛАР ГЕНЕРАЦИЯСЫ ---
// const imgs = [
//     "https://images.unsplash.com/photo-1696446701796-da61225697cc", // iPhone
//     "https://images.unsplash.com/photo-1707223516581-9f939023758b", // Samsung
//     "https://images.unsplash.com/photo-1517336714460-45732a977611", // MacBook
//     "https://images.unsplash.com/photo-1589739900243-4b52cd9b104e"  // Tab
// ];

// const products = [];
// for(let i = 0; i < 260; i++) {
//     const brand = i % 2 === 0 ? "Apple" : "Samsung";
//     products.push({
//         id: i,
//         brand: brand,
//         name: `${brand} Pro #${i + 1}`,
//         price: Math.floor(Math.random() * (800000 - 50000) + 50000),
//         image: `${imgs[i % 4]}?w=400&sig=${i}`
//     });
// }

// function render() {
//     const grid = document.getElementById('productGrid');
//     grid.innerHTML = products.map(p => `
//         <div class="soft-ui p-5 flex flex-col group">
//             <div class="h-44 mb-4 rounded-2xl overflow-hidden bg-white shadow-inner">
//                 <img src="${p.image}" loading="lazy" class="w-full h-full object-cover group-hover:scale-110 transition duration-700">
//             </div>
//             <div class="flex-1">
//                 <span class="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">${p.brand}</span>
//                 <h3 class="font-bold text-slate-700 mb-2 truncate">${p.name}</h3>
//                 <p class="text-xl font-black">${p.price.toLocaleString()} ₸</p>
//             </div>
//             <button onclick="addToCart(${p.id})" class="mt-4 w-full py-3 bg-slate-900 text-white rounded-xl font-bold text-sm active:scale-95 transition italic">Себетке</button>
//         </div>
//     `).join('');
// }

// // --- 3. СЕБЕТ ЖӘНЕ ТАПСЫРЫС ---
// let cart = [];

// function addToCart(id) {
//     cart.push(products.find(x => x.id === id));
//     updateUI();
// }

// function updateUI() {
//     document.getElementById('cartCount').innerText = cart.length;
//     const total = cart.reduce((s, i) => s + i.price, 0);
//     document.getElementById('totalPrice').innerText = `${total.toLocaleString()} ₸`;
//     document.getElementById('cartItems').innerHTML = cart.map((i, idx) => `
//         <div class="flex items-center gap-4 bg-slate-100 p-3 rounded-2xl">
//             <img src="${i.image}" class="w-12 h-12 rounded-lg object-cover">
//             <div class="flex-1 font-bold text-xs truncate">${i.name}</div>
//             <button onclick="cart.splice(${idx},1); updateUI();" class="text-red-400 font-bold">&times;</button>
//         </div>
//     `).join('');
// }

// function toggleCart() { document.getElementById('cartSidebar').classList.toggle('translate-x-full'); }

// // --- 4. САТЫП АЛУ ЛОГИКАСЫ (МЕКЕН-ЖАЙ) ---
// function openCheckout() {
//     if(cart.length === 0) return alert("Себет бос!");
//     document.getElementById('checkoutModal').classList.remove('hidden');
// }

// function closeCheckout() {
//     document.getElementById('checkoutModal').classList.add('hidden');
// }

// function confirmOrder() {
//     const user = document.getElementById('orderUser').value;
//     const phone = document.getElementById('orderPhone').value;
//     const address = document.getElementById('orderAddress').value;

//     if(!user || !phone || !address) return alert("Барлық жолақты толтырыңыз!");

//     // Менеджерге WhatsApp хабарламасын дайындау
//     let itemsText = cart.map(i => `- ${i.name} (${i.price} ₸)`).join('%0A');
//     const total = cart.reduce((s, i) => s + i.price, 0);
//     const message = `ЖАҢА ТАПСЫРЫС!%0A%0AКлиент: ${user}%0AТелефон: ${phone}%0AМекен-жай: ${address}%0A%0AТауарлар:%0A${itemsText}%0A%0AЖАЛПЫ СОМАСЫ: ${total} ₸`;

//     window.open(`https://wa.me/77071234567?text=${message}`);
    
//     alert("Тапсырыс жіберілді! Менеджер хабарласады.");
//     cart = [];
//     updateUI();
//     closeCheckout();
//     toggleCart();
// }

// render();



// --- 1. АВТОРИЗАЦИЯ ---
function switchAuth(type) {
    document.getElementById('regForm').classList.toggle('hidden', type === 'log');
    document.getElementById('logForm').classList.toggle('hidden', type === 'reg');
    document.getElementById('tabReg').className = type === 'reg' ? "flex-1 py-3 rounded-xl font-bold bg-white shadow-sm" : "flex-1 py-3 rounded-xl font-bold text-slate-500";
    document.getElementById('tabLog').className = type === 'log' ? "flex-1 py-3 rounded-xl font-bold bg-white shadow-sm" : "flex-1 py-3 rounded-xl font-bold text-slate-500";
}

document.getElementById('regForm').onsubmit = (e) => {
    e.preventDefault();
    const user = { name: document.getElementById('rName').value, email: document.getElementById('rEmail').value, pass: document.getElementById('rPass').value };
    localStorage.setItem(user.email, JSON.stringify(user));
    alert("Тіркелу сәтті! Енді кіріңіз.");
    switchAuth('log');
};

document.getElementById('logForm').onsubmit = (e) => {
    e.preventDefault();
    const email = document.getElementById('lEmail').value;
    const pass = document.getElementById('lPass').value;
    const saved = JSON.parse(localStorage.getItem(email));

    if(saved && saved.pass === pass) {
        document.getElementById('authScreen').classList.add('hidden');
        document.getElementById('mainApp').classList.remove('hidden');
        document.getElementById('userName').innerText = `Сәлем, ${saved.name}`;
    } else {
        alert("Email немесе құпия сөз қате!");
    }
};

// --- 2. БІРЕГЕЙ ТАУАРЛАР ГЕНЕРАТОРЫ ---
const appleModels = ["iPhone 15 Pro", "iPhone 14 Plus", "MacBook Air M3", "iPad Pro M2", "Apple Watch Series 9", "AirPods Max"];
const samsungModels = ["Galaxy S24 Ultra", "Galaxy Z Fold 5", "Galaxy A54 5G", "Galaxy Tab S9", "Galaxy Watch 6 Pro", "Galaxy Buds 2 Pro"];
const colors = ["Space Gray", "Titanium Blue", "Phantom Black", "Cream White", "Deep Purple", "Silver Metallic"];
const storage = ["128GB", "256GB", "512GB", "1TB"];

const imgs = [
    "https://images.unsplash.com/photo-1696446701796-da61225697cc", // iPhone
    "https://images.unsplash.com/photo-1707223516581-9f939023758b", // Samsung
    "https://images.unsplash.com/photo-1517336714460-45732a977611", // MacBook
    "https://images.unsplash.com/photo-1589739900243-4b52cd9b104e"  // Tab
];

const allProducts = [];
for(let i = 0; i < 256; i++) {
    const isApple = i % 2 === 0;
    const brand = isApple ? "Apple" : "Samsung";
    const models = isApple ? appleModels : samsungModels;
    
    // БІРЕГЕЙ АТ ЖАСАУ
    const model = models[i % models.length];
    const color = colors[i % colors.length];
    const rom = storage[i % storage.length];
    const uniqueName = `${model} ${color} ${rom}`; // Мысалы: iPhone 15 Pro Space Gray 512GB

    allProducts.push({
        id: i,
        brand: brand,
        name: uniqueName,
        price: Math.floor(Math.random() * (900000 - 45000) + 45000),
        image: `${imgs[i % 4]}?w=400&sig=${i}`
    });
}

function render() {
    const grid = document.getElementById('productGrid');
    grid.innerHTML = allProducts.map(p => `
        <div class="soft-ui p-5 flex flex-col group border border-white/50">
            <div class="h-44 mb-4 rounded-2xl overflow-hidden bg-white">
                <img src="${p.image}" loading="lazy" class="w-full h-full object-cover group-hover:scale-110 transition duration-700">
            </div>
            <div class="flex-1">
                <span class="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">${p.brand}</span>
                <h3 class="font-bold text-sm text-slate-700 mb-2 leading-tight">${p.name}</h3>
                <p class="text-xl font-black">${p.price.toLocaleString()} ₸</p>
            </div>
            <button onclick="addToCart(${p.id})" class="mt-4 w-full py-3 bg-slate-900 text-white rounded-xl font-bold text-xs uppercase active:scale-95 transition">Себетке</button>
        </div>
    `).join('');
}

// --- 3. СЕБЕТ ЖӘНЕ ТАПСЫРЫС ---
let cart = [];

function addToCart(id) {
    cart.push(allProducts.find(x => x.id === id));
    updateUI();
}

function updateUI() {
    document.getElementById('cartCount').innerText = cart.length;
    const total = cart.reduce((s, i) => s + i.price, 0);
    document.getElementById('totalPrice').innerText = `${total.toLocaleString()} ₸`;
    document.getElementById('cartItems').innerHTML = cart.map((i, idx) => `
        <div class="flex items-center gap-4 bg-slate-100 p-3 rounded-2xl border border-white">
            <img src="${i.image}" class="w-10 h-10 rounded-lg object-cover">
            <div class="flex-1 font-bold text-[10px]">${i.name}</div>
            <button onclick="cart.splice(${idx},1); updateUI();" class="text-red-400 font-bold px-2">&times;</button>
        </div>
    `).join('');
}

function toggleCart() { document.getElementById('cartSidebar').classList.toggle('translate-x-full'); }

function openCheckout() {
    if(cart.length === 0) return alert("Себет бос!");
    document.getElementById('checkoutModal').classList.remove('hidden');
}

function closeCheckout() { document.getElementById('checkoutModal').classList.add('hidden'); }

function confirmOrder() {
    const phone = document.getElementById('orderPhone').value;
    const address = document.getElementById('orderAddress').value;

    if(!phone || !address) return alert("Нөмір мен мекен-жайды жазыңыз!");

    const itemsText = cart.map(i => `- ${i.name} (${i.price} ₸)`).join('%0A');
    const total = cart.reduce((s, i) => s + i.price, 0);
    const message = `ЖАҢА ТАПСЫРЫС%0A%0AТелефон: ${phone}%0AМекен-жай: ${address}%0A%0AЗаттар:%0A${itemsText}%0A%0AЖалпы: ${total} ₸`;

    window.open(`https://wa.me/77070000000?text=${message}`);
    
    alert("Тапсырыс WhatsApp-қа жіберілді!");
    cart = []; updateUI(); closeCheckout(); toggleCart();
}

render();