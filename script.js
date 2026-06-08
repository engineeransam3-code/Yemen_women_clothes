
// 1. The Complete 50 Yemeni Traditional Clothing Products
// 1. The Complete 50 Yemeni Traditional Clothing Products (Your Custom Images)
const products = [
    // Sana'a & North (1-10)
    { id: 1, name: "Authentic Sana'ani Sitara", price: 45000, category: "North", img: "assets/img/sanaa_sitara_1.jpg" },
    { id: 2, name: "Sana'ani Sharshaf", price: 38000, category: "North", img: "assets/img/sanaa_sharshaf_1.jpg" },
    { id: 3, name: "Embroidered Sana'ani Zanna", price: 25000, category: "North", img: "assets/img/sanaa_embroidered_1.jpg" },
    { id: 4, name: "Velvet Bridal Thobe", price: 85000, category: "North", img: "assets/img/sanaa_velora_1.jpg" },
    { id: 5, name: "Sana'ani Maqrama", price: 15000, category: "North", img: "assets/img/sanaa_maqrama_1.jpg" },
    { id: 6, name: "Amrani Dark Velvet Dress", price: 55000, category: "North", img: "assets/img/sanaa_velora_2.jpg" },
    { id: 7, name: "Hajjah Mountain Dress", price: 32000, category: "North", img: "assets/img/sanaa_hajah_1.jpg" },
    { id: 8, name: "Saada Traditional Tunic", price: 28000, category: "North", img: "assets/img/sanaa_saadah_1.jpg" },
    { id: 9, name: "Sana'ani Ghalila (Vest)", price: 22000, category: "North", img: "assets/img/sanaa_Ghalila_1.jpg" },
    { id: 10, name: "Modern Sana'ani Sitara Fusion", price: 42000, category: "North", img: "assets/img/sanaa_sitara_2.jpg" },

    // Aden & South (11-20)
    { id: 11, name: "Classic Adeni Dir'a", price: 20000, category: "South", img: "assets/img/aden_dira_1.jpg" },
    { id: 12, name: "Adeni Dir'a with Gold Zari", price: 35000, category: "South", img: "assets/img/aden_dira_sari_1.jpg" },
    { id: 13, name: "Lahji Flowing Chiffon Dress", price: 24000, category: "South", img: "assets/img/lahji_dress_1.jpg" },
    { id: 14, name: "Adeni Wedding Dir'a", price: 95000, category: "South", img: "assets/img/adeni_wedding_1.jpg" },
    { id: 15, name: "Abyan Coastal Cotton Dress", price: 18000, category: "South", img: "assets/img/abyan_dress.jpg" },
    { id: 16, name: "Adeni Wilaya Set", price: 30000, category: "South", img: "assets/img/aden_dress.jpg" },
    { id: 17, name: "Modern Two-Tone Adeni Dir'a", price: 26000, category: "South", img: "assets/img/aden_dira_2.jpg" },
    { id: 18, name: "Adeni House Dir'a", price: 15000, category: "South", img: "assets/img/aden_fabric.jpg" },
    { id: 19, name: "Silk Dir'a with Painted Motifs", price: 40000, category: "South", img: "assets/img/aden_dira_3.jpg" },
    { id: 20, name: "Girls' Miniature Adeni Dir'a", price: 12000, category: "South", img: "assets/img/adeni_girles_1.jpg" },

    // Taiz & Central (21-30)
    { id: 21, name: "Taizi Embroidered Black Dress", price: 38000, category: "Central", img: "assets/img/taiz_dress_1.jpg" },
    { id: 22, name: "Ibbi Green Velvet Wedding Dress", price: 88000, category: "Central", img: "assets/img/ibb_dress_1.jpg" },
    { id: 23, name: "Taizi Qamis", price: 22000, category: "Central", img: "assets/img/taiz_qamis_1.jpg" },
    { id: 24, name: "Jibla Style Vintage Floral Dress", price: 28000, category: "Central", img: "assets/img/jibla_dress_1.jpg" },
    { id: 25, name: "Taizi Maqawta Wrap", price: 14000, category: "Central", img: "assets/img/taiz_red_dress_1.jpg" },
    { id: 26, name: "Heavy Cotton Taizi Winter Dress", price: 35000, category: "Central", img: "assets/img/taiz_winter_dress_1.jpg" },
    { id: 27, name: "Ibbi Silver-Threaded Gown", price: 65000, category: "Central", img: "assets/img/ibb_dress_3.jpg" },
    { id: 28, name: "Taizi Red/Black Striped Skirt", price: 20000, category: "Central", img: "assets/img/taiz_red_dress_2.jpg" },
    { id: 29, name: "Modern Taizi Fusion Abaya", price: 45000, category: "Central", img: "assets/img/taiz_modern_abya_1.jpg" },
    { id: 30, name: "Girls' Taizi Embroidered Thobe", price: 16000, category: "Central", img: "assets/img/taiz_thoub_dress_1.jpg" },

    // Hadhramaut & East (31-40)
    { id: 31, name: "Hadhrami Black Thobe", price: 50000, category: "East", img: "assets/img/Hadramout_thoub_dress_1.jpg" },
    { id: 32, name: "Al-Mahri Loose Velvet Dress", price: 55000, category: "East", img: "assets/img/mahra_dress_1.jpg" },
    { id: 33, name: "Hadhrami Bridal Qamis", price: 110000, category: "East", img: "assets/img/hadrami_dress_1.jpg" },
    { id: 34, name: "Shabwani Desert Flowing Robe", price: 30000, category: "East", img: "assets/img/Hadramout_thoub_dress_2.jpg" },
    { id: 35, name: "Hadhrami Subaiyya", price: 28000, category: "East", img: "assets/img/hadrami_dress_2.jpg" },
    { id: 36, name: "Al-Mahri Everyday Cotton Tunic", price: 20000, category: "East", img: "assets/img/mahra_dress_2.jpg" },
    { id: 37, name: "Tarim Modest Scholar Dress", price: 25000, category: "East", img: "assets/img/Hadramout_thoub_dress_3.jpg" },
    { id: 38, name: "Hadhrami Gold-Plated Belted Gown", price: 85000, category: "East", img: "assets/img/hadrami_dress_3.jpg" },
    { id: 39, name: "Modern Hadhrami Chiffon Overlay", price: 42000, category: "East", img: "assets/img/Hadramout_thoub_dress_4.jpg" },
    { id: 40, name: "Girls' Hadhrami Eid Thobe", price: 18000, category: "East", img: "assets/img/mahra_dress_3.jpg" },

    // Tihama & Coastal (41-47)
    { id: 41, name: "Tihami Light Cotton Striped Dress", price: 15000, category: "Coastal", img: "assets/img/tihama_drees_1.jpg" },
    { id: 42, name: "Zabidi Bridal Thobe", price: 60000, category: "Coastal", img: "assets/img/tihama_drees_2.jpg" },
    { id: 43, name: "Hodeidah Coastal Wrap Dress", price: 22000, category: "Coastal", img: "assets/img/tihama_drees_3.jpg" },
    { id: 44, name: "Tihami Sundress", price: 18000, category: "Coastal", img: "assets/img/tihama_sundress_1.jpg" },
    { id: 45, name: "Zabidi Hand-Woven Tunic", price: 26000, category: "Coastal", img: "assets/img/tihama_drees_4.jpg" },
    { id: 46, name: "Modern Tihami Linen Dress", price: 35000, category: "Coastal", img: "assets/img/tihama_sundress_2.jpg" },
    { id: 47, name: "Girls' Tihami Yellow Cotton Dress", price: 12000, category: "Coastal", img: "assets/img/tihama_sundress_3.jpg" },

    // Modern Fusions (48-50)
    { id: 48, name: "Sitara Print Open Cardigan", price: 28000, category: "Fusion", img: "assets/img/sanaa_sitara_3.jpg" },
    { id: 49, name: "Dir'a-Inspired Silk Jumpsuit", price: 45000, category: "Fusion", img: "assets/img/aden_dira_sari_2.jpg" },
    { id: 50, name: "Sana'ani Embroidered Denim Jacket", price: 38000, category: "Fusion", img: "assets/img/taiz_modern_abya_2.jpg" }
];

// 2. Initialize Cart using localStorage
let cart = JSON.parse(localStorage.getItem('eleganceCart')) || [];
let currentCategory = 'All'; // Track active category

// 3. Render & Filter Products
function renderProducts(categoryToRender = 'All') {
    const grid = document.getElementById('productGrid');
    if (!grid) return; 

    grid.innerHTML = ''; // Clear current products

    const filteredProducts = categoryToRender === 'All' 
        ? products 
        : products.filter(p => p.category === categoryToRender);

    filteredProducts.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${product.img}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>${product.price.toLocaleString()} YR</p>
            <button class="btn" onclick="addToCart(${product.id})">Add to Cart</button>
        `;
        grid.appendChild(card);
    });
}

function filterProducts(category) {
    currentCategory = category;
    
    // Update active button styling
    const buttons = document.querySelectorAll('.category-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    // Re-render
    renderProducts(category);
}

// 4. Cart Logic
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    cart.push(product);
    localStorage.setItem('eleganceCart', JSON.stringify(cart));
    updateCartUI();
    alert(`${product.name} added to cart!`);
}

function updateCartUI() {
    const countEl = document.getElementById('cartCount');
    if(countEl) countEl.innerText = cart.length;
    
    const cartItemsContainer = document.getElementById('cartItems');
    if(!cartItemsContainer) return;

    let total = 0;
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p>Your cart is empty.</p>';
    } else {
        cartItemsContainer.innerHTML = ''; 
        cart.forEach((item) => {
            total += item.price;
            cartItemsContainer.innerHTML += `
                <div class="cart-item">
                    <span>${item.name}</span>
                    <span>${item.price.toLocaleString()} YR</span>
                </div>
            `;
        });
    }
    document.getElementById('cartTotal').innerText = total.toLocaleString();
}

// 5. Modal Controls
function openModal(modalId) { document.getElementById(modalId).style.display = 'block'; }
function closeModal(modalId) { document.getElementById(modalId).style.display = 'none'; }

function openPayment() {
    if (cart.length === 0) {
        alert("Your cart is empty.");
        return;
    }
    closeModal('cartModal');
    openModal('paymentModal');
}

// 6. Custom JS Form Validations
function showError(elementId, message) {
    const errorEl = document.getElementById(elementId);
    if(errorEl) {
        errorEl.innerText = message;
        errorEl.style.display = 'block';
    }
}

function validateAuth(event, type) {
    const passId = type === 'login' ? 'loginPass' : 'regPass';
    const password = document.getElementById(passId).value;
    const errorId = type === 'login' ? 'loginError' : 'regError';

    if (password.length < 6) {
        showError(errorId, "Password must be at least 6 characters.");
        event.preventDefault(); 
        return false;
    }
    return true; 
}

function validatePayment(event) {
    const cardNum = document.getElementById('cardNumber').value;
    const cvv = document.getElementById('cardCvv').value;

    if (cardNum.length !== 16 || isNaN(cardNum)) {
        showError('paymentError', "Card number must be exactly 16 digits.");
        event.preventDefault();
        return false;
    }
    if (cvv.length < 3 || isNaN(cvv)) {
        showError('paymentError', "Invalid CVV.");
        event.preventDefault();
        return false;
    }
    
    localStorage.removeItem('eleganceCart');
    return true; 
}

// Initialize the page scripts
renderProducts();
updateCartUI();