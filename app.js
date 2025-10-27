// Additional Data
const shippingMethods = [
  { id: 'standard', name: 'Standard Shipping', duration: '5-7 business days', price: 0, freeThreshold: 100 },
  { id: 'express', name: 'Express Shipping', duration: '2-3 business days', price: 10 },
  { id: 'nextday', name: 'Next Day Delivery', duration: '1 business day', price: 20 },
  { id: 'pickup', name: 'Store Pickup', duration: 'Ready in 2 hours', price: 0 }
];

const countries = ['India', 'United States', 'United Kingdom', 'Canada', 'Australia'];

const indianStates = [
  'Andhra Pradesh', 'Karnataka', 'Kerala', 'Tamil Nadu', 'Telangana',
  'Maharashtra', 'Gujarat', 'Delhi', 'Uttar Pradesh', 'West Bengal'
];

const paymentMethods = [
  { id: 'card', name: 'Credit/Debit Card', description: 'Visa, Mastercard, Amex, RuPay', icon: '💳' },
  { id: 'upi', name: 'UPI', description: 'Google Pay, PhonePe, Paytm', icon: '📱' },
  { id: 'netbanking', name: 'Net Banking', description: 'All major banks', icon: '🏦' },
  { id: 'wallet', name: 'Digital Wallet', description: 'Paytm, PhonePe, Amazon Pay', icon: '👛' },
  { id: 'cod', name: 'Cash on Delivery', description: 'Pay when you receive', icon: '💵' }
];

const banks = [
  'State Bank of India', 'HDFC Bank', 'ICICI Bank', 'Axis Bank',
  'Kotak Mahindra Bank', 'Punjab National Bank', 'Bank of Baroda',
  'Canara Bank', 'Union Bank of India', 'Bank of India'
];

const wallets = [
  { name: 'Paytm', icon: 'paytm-logo' },
  { name: 'PhonePe', icon: 'phonepe-logo' },
  { name: 'Amazon Pay', icon: 'amazonpay-logo' },
  { name: 'Google Pay', icon: 'googlepay-logo' }
];

const promoCodes = [
  { code: 'SAVE10', discount: 10, type: 'percentage' },
  { code: 'FIRST20', discount: 20, type: 'percentage' },
  { code: 'FLAT50', discount: 50, type: 'fixed' }
];

const TAX_RATE = 0.10;
const CURRENCY = '₹';

// Extended Products Data with full details
const products = [
  {
    id: 1,
    name: "Classic Black Hoodie",
    price: 49.99,
    color: "Black",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500",
    description: "Premium cotton blend, perfect for everyday wear. This classic black hoodie combines comfort with style.",
    material: "80% Cotton, 20% Polyester",
    care: "Machine wash cold, tumble dry low",
    sizes: ["S", "M", "L", "XL", "XXL"],
    images: [
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500",
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&q=90",
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&q=85"
    ]
  },
  {
    id: 2,
    name: "Navy Blue Essential",
    price: 54.99,
    color: "Navy Blue",
    image: "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=500",
    description: "Comfortable fit with modern design. Perfect for casual outings and everyday comfort.",
    material: "85% Cotton, 15% Polyester",
    care: "Machine wash cold, tumble dry low",
    sizes: ["S", "M", "L", "XL", "XXL"],
    images: [
      "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=500",
      "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=500&q=90",
      "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=500&q=85"
    ]
  },
  {
    id: 3,
    name: "Gray Minimalist",
    price: 44.99,
    color: "Gray",
    image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500",
    description: "Soft fabric with timeless style. A versatile piece for any wardrobe.",
    material: "100% Cotton",
    care: "Machine wash cold, hang dry",
    sizes: ["S", "M", "L", "XL", "XXL"],
    images: [
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500",
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500&q=90",
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500&q=85"
    ]
  },
  {
    id: 4,
    name: "White Urban Style",
    price: 52.99,
    color: "White",
    image: "https://images.unsplash.com/photo-1620799139507-2a76f79a2f4d?w=500",
    description: "Clean look with premium quality. Elevate your streetwear game.",
    material: "80% Cotton, 20% Polyester",
    care: "Machine wash cold, tumble dry low",
    sizes: ["S", "M", "L", "XL", "XXL"],
    images: [
      "https://images.unsplash.com/photo-1620799139507-2a76f79a2f4d?w=500",
      "https://images.unsplash.com/photo-1620799139507-2a76f79a2f4d?w=500&q=90",
      "https://images.unsplash.com/photo-1620799139507-2a76f79a2f4d?w=500&q=85"
    ]
  },
  {
    id: 5,
    name: "Olive Green Streetwear",
    price: 59.99,
    color: "Olive Green",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=500",
    description: "Trendy color with durable construction. Built to last season after season.",
    material: "85% Cotton, 15% Polyester",
    care: "Machine wash cold, tumble dry low",
    sizes: ["S", "M", "L", "XL", "XXL"],
    images: [
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=500",
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=500&q=90",
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=500&q=85"
    ]
  },
  {
    id: 6,
    name: "Burgundy Classic",
    price: 56.99,
    color: "Burgundy",
    image: "https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?w=500",
    description: "Rich color with comfortable fit. Stand out with this sophisticated shade.",
    material: "80% Cotton, 20% Polyester",
    care: "Machine wash cold, tumble dry low",
    sizes: ["S", "M", "L", "XL", "XXL"],
    images: [
      "https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?w=500",
      "https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?w=500&q=90",
      "https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?w=500&q=85"
    ]
  },
  {
    id: 7,
    name: "Charcoal Premium",
    price: 64.99,
    color: "Charcoal",
    image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=500",
    description: "Heavyweight fabric with superior quality. Our premium line for discerning customers.",
    material: "90% Cotton, 10% Polyester",
    care: "Machine wash cold, tumble dry low",
    sizes: ["S", "M", "L", "XL", "XXL"],
    images: [
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=500",
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=500&q=90",
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=500&q=85"
    ]
  },
  {
    id: 8,
    name: "Forest Green Eco",
    price: 62.99,
    color: "Forest Green",
    image: "https://images.unsplash.com/photo-1614676471928-2ed0ad1061a4?w=500",
    description: "Sustainable materials, eco-friendly production. Feel good about your purchase.",
    material: "100% Organic Cotton",
    care: "Machine wash cold, hang dry",
    sizes: ["S", "M", "L", "XL", "XXL"],
    images: [
      "https://images.unsplash.com/photo-1614676471928-2ed0ad1061a4?w=500",
      "https://images.unsplash.com/photo-1614676471928-2ed0ad1061a4?w=500&q=90",
      "https://images.unsplash.com/photo-1614676471928-2ed0ad1061a4?w=500&q=85"
    ]
  }
];

// Cart Settings
const FREE_SHIPPING_THRESHOLD = 100;
const SHIPPING_COST = 5.99;
const MAX_QUANTITY_PER_ITEM = 10;

// Cart State (stored in memory)
let cart = [];

// Checkout State
let checkoutData = {
  contact: {},
  shipping: {},
  billing: {},
  shippingMethod: null,
  promoCode: null,
  discount: 0
};

// Payment State
let paymentData = {
  method: null,
  details: {}
};

// Current Page State
let currentPage = 'shop';

// Product detail state
let selectedProductSize = null;
let detailQuantity = 1;

// Initialize App
function init() {
  checkHashRoute();
  renderProducts();
  setupEventListeners();
  updateCartUI();
  populateFormOptions();
  setupCheckoutForm();
  setupPaymentForm();
}

// Check hash route on page load and hash change
function checkHashRoute() {
  const hash = window.location.hash;
  
  if (hash.startsWith('#product/')) {
    const productId = parseInt(hash.split('/')[1]);
    showProductDetail(productId);
  } else if (hash === '#about') {
    showAboutPage();
  } else if (hash === '#contact') {
    showContactPage();
  } else {
    showMainShop();
  }
}

// Show main shop view
function showMainShop() {
  hideAllPages();
  document.getElementById('mainShopView').style.display = 'block';
  document.getElementById('productDetailView').style.display = 'none';
  currentPage = 'shop';
}

// Hide all page views
function hideAllPages() {
  document.getElementById('aboutPage').style.display = 'none';
  document.getElementById('contactPage').style.display = 'none';
}

// Show About page
function showAboutPage() {
  hideAllPages();
  document.getElementById('mainShopView').style.display = 'none';
  document.getElementById('productDetailView').style.display = 'none';
  document.getElementById('aboutPage').style.display = 'block';
  currentPage = 'about';
  window.scrollTo(0, 0);
}

// Show Contact page
function showContactPage() {
  hideAllPages();
  document.getElementById('mainShopView').style.display = 'none';
  document.getElementById('productDetailView').style.display = 'none';
  document.getElementById('contactPage').style.display = 'block';
  currentPage = 'contact';
  window.scrollTo(0, 0);
}

// Show product detail view
function showProductDetail(productId) {
  const product = products.find(p => p.id === productId);
  
  if (!product) {
    showMainShop();
    showToast('Product not found');
    return;
  }
  
  hideAllPages();
  document.getElementById('mainShopView').style.display = 'none';
  document.getElementById('productDetailView').style.display = 'block';
  currentPage = 'product-detail';
  
  renderProductDetail(product);
  window.scrollTo(0, 0);
}

// Render product detail
function renderProductDetail(product) {
  // Update breadcrumb
  document.getElementById('productBreadcrumb').textContent = product.name;
  
  // Update main image
  document.getElementById('mainProductImage').src = product.images[0];
  document.getElementById('mainProductImage').alt = product.name;
  
  // Render thumbnails
  const thumbnailContainer = document.getElementById('thumbnailContainer');
  thumbnailContainer.innerHTML = product.images.map((img, index) => `
    <img src="${img}" alt="${product.name}" class="thumbnail ${index === 0 ? 'active' : ''}" 
         onclick="changeMainImage('${img}', event)">
  `).join('');
  
  // Update product info
  document.getElementById('detailProductName').textContent = product.name;
  document.getElementById('detailProductColor').innerHTML = `<span class="product-color">${product.color}</span>`;
  document.getElementById('detailProductPrice').textContent = `${CURRENCY}${product.price.toFixed(2)}`;
  document.getElementById('detailProductDescription').textContent = product.description;
  
  // Render size options
  const sizeOptions = document.getElementById('detailSizeOptions');
  sizeOptions.innerHTML = product.sizes.map((size, index) => `
    <button class="size-option ${index === 0 ? 'active' : ''}" onclick="selectDetailSize('${size}', event)">
      ${size}
    </button>
  `).join('');
  
  // Set default size
  selectedProductSize = product.sizes[0];
  
  // Reset quantity
  detailQuantity = 1;
  document.getElementById('detailQuantity').value = 1;
  
  // Update specifications
  document.getElementById('detailMaterial').textContent = product.material;
  document.getElementById('detailCare').textContent = product.care;
  
  // Store current product ID for cart operations
  window.currentDetailProductId = product.id;
}

// Change main image
function changeMainImage(imgSrc, event) {
  document.getElementById('mainProductImage').src = imgSrc;
  
  // Update active thumbnail
  document.querySelectorAll('.thumbnail').forEach(t => t.classList.remove('active'));
  event.target.classList.add('active');
}

// Select detail size
function selectDetailSize(size, event) {
  selectedProductSize = size;
  
  // Update active size button
  document.querySelectorAll('.size-option').forEach(btn => btn.classList.remove('active'));
  event.target.classList.add('active');
}

// Change detail quantity
function changeDetailQuantity(change) {
  const input = document.getElementById('detailQuantity');
  let newValue = detailQuantity + change;
  
  if (newValue < 1) newValue = 1;
  if (newValue > MAX_QUANTITY_PER_ITEM) newValue = MAX_QUANTITY_PER_ITEM;
  
  detailQuantity = newValue;
  input.value = newValue;
}

// Add detail to cart
function addDetailToCart() {
  const productId = window.currentDetailProductId;
  const product = products.find(p => p.id === productId);
  
  if (!product || !selectedProductSize) {
    showToast('Please select a size');
    return;
  }
  
  // Check if product with same size already exists in cart
  const existingItem = cart.find(item => item.id === productId && item.size === selectedProductSize);
  
  if (existingItem) {
    const newQuantity = existingItem.quantity + detailQuantity;
    if (newQuantity <= MAX_QUANTITY_PER_ITEM) {
      existingItem.quantity = newQuantity;
    } else {
      existingItem.quantity = MAX_QUANTITY_PER_ITEM;
      showToast(`Maximum quantity (${MAX_QUANTITY_PER_ITEM}) reached for this item`);
      return;
    }
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      color: product.color,
      image: product.image,
      size: selectedProductSize,
      quantity: detailQuantity
    });
  }
  
  updateCartUI();
  showToast(`${product.name} (${selectedProductSize}) x${detailQuantity} added to cart!`);
}

// Back to shop
function backToShop() {
  window.location.hash = '';
  showMainShop();
}

// Render Products
function renderProducts() {
  const productsGrid = document.getElementById('productsGrid');
  
  products.forEach(product => {
    const productCard = document.createElement('div');
    productCard.className = 'product-card';
    productCard.innerHTML = `
      <a href="#product/${product.id}" target="_blank" rel="noopener noreferrer"><img src="${product.image}" alt="${product.name}" class="product-image"></a>
      <div class="product-info">
        <a href="#product/${product.id}" class="product-name-link" target="_blank" rel="noopener noreferrer"><h3 class="product-name">${product.name}</h3></a>
        <span class="product-color">${product.color}</span>
        <p class="product-description">${product.description}</p>
        <div class="product-price">${CURRENCY}${product.price.toFixed(2)}</div>
        <div class="product-actions">
          <select class="size-select" id="size-${product.id}">
            ${product.sizes.map(size => `<option value="${size}">${size}</option>`).join('')}
          </select>
          <button class="btn btn--primary add-to-cart-btn" onclick="addToCart(${product.id})">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <path d="M16 10a4 4 0 0 1-8 0"></path>
            </svg>
            Add to Cart
          </button>
        </div>
      </div>
    `;
    productsGrid.appendChild(productCard);
  });
}

// Setup Event Listeners
function setupEventListeners() {
  // Cart Toggle
  document.getElementById('cartBtn').addEventListener('click', openCart);
  document.getElementById('cartClose').addEventListener('click', closeCart);
  document.getElementById('cartOverlay').addEventListener('click', closeCart);
  
  // Hamburger Menu - Initialize
  initHamburgerMenu();
  

  
  // Header Scroll Effect
  window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
  
  // Hash change listener for routing
  window.addEventListener('hashchange', checkHashRoute);
  
  // Contact form setup
  setupContactForm();
}

// Hamburger Menu Functionality
function initHamburgerMenu() {
  const hamburger = document.getElementById('hamburgerBtn');
  const mobileNav = document.getElementById('nav');
  const mobileNavLinks = document.querySelectorAll('.nav-link');
  
  if (!hamburger || !mobileNav) return;
  
  // Toggle menu on hamburger click
  hamburger.addEventListener('click', (e) => {
    e.stopPropagation();
    hamburger.classList.toggle('active');
    mobileNav.classList.toggle('active');
    document.body.classList.toggle('menu-open');
  });
  
  // Close menu when any navigation link is clicked
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      mobileNav.classList.remove('active');
      document.body.classList.remove('menu-open');
    });
  });
  
  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (mobileNav.classList.contains('active') && 
        !mobileNav.contains(e.target) && 
        !hamburger.contains(e.target)) {
      hamburger.classList.remove('active');
      mobileNav.classList.remove('active');
      document.body.classList.remove('menu-open');
    }
  });
}

// Toggle Mobile Menu (kept for compatibility)
function toggleMenu() {
  const nav = document.getElementById('nav');
  const hamburger = document.getElementById('hamburgerBtn');
  nav.classList.toggle('active');
  hamburger.classList.toggle('active');
}

// Add to Cart
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  const sizeSelect = document.getElementById(`size-${productId}`);
  const selectedSize = sizeSelect.value;
  
  // Check if product with same size already exists in cart
  const existingItem = cart.find(item => item.id === productId && item.size === selectedSize);
  
  if (existingItem) {
    if (existingItem.quantity < MAX_QUANTITY_PER_ITEM) {
      existingItem.quantity++;
    } else {
      showToast(`Maximum quantity (${MAX_QUANTITY_PER_ITEM}) reached for this item`);
      return;
    }
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      color: product.color,
      image: product.image,
      size: selectedSize,
      quantity: 1
    });
  }
  
  updateCartUI();
  showToast(`${product.name} (${selectedSize}) added to cart!`);
}

// Update Cart UI
function updateCartUI() {
  const cartBadge = document.getElementById('cartBadge');
  const cartItems = document.getElementById('cartItems');
  const cartEmpty = document.getElementById('cartEmpty');
  const cartFooter = document.getElementById('cartFooter');
  
  // Update badge
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartBadge.textContent = totalItems;
  cartBadge.style.display = totalItems > 0 ? 'flex' : 'none';
  
  // Update cart display
  if (cart.length === 0) {
    cartEmpty.style.display = 'flex';
    cartItems.style.display = 'none';
    cartFooter.style.display = 'none';
  } else {
    cartEmpty.style.display = 'none';
    cartItems.style.display = 'flex';
    cartFooter.style.display = 'block';
    
    // Render cart items
    cartItems.innerHTML = cart.map(item => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" class="cart-item-image">
        <div class="cart-item-details">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-meta">${item.color} • Size ${item.size}</div>
          <div class="cart-item-price">${CURRENCY}${item.price.toFixed(2)}</div>
          <div class="cart-item-actions">
            <div class="quantity-controls">
              <button class="quantity-btn" onclick="updateQuantity(${item.id}, '${item.size}', -1)" ${item.quantity <= 1 ? 'disabled' : ''}>
                −
              </button>
              <span class="quantity-value">${item.quantity}</span>
              <button class="quantity-btn" onclick="updateQuantity(${item.id}, '${item.size}', 1)" ${item.quantity >= MAX_QUANTITY_PER_ITEM ? 'disabled' : ''}>
                +
              </button>
            </div>
            <button class="remove-btn" onclick="removeFromCart(${item.id}, '${item.size}')">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>
        </div>
      </div>
    `).join('');
    
    // Update totals
    updateCartTotals();
  }
}

// Update Cart Totals
function updateCartTotals() {
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const total = subtotal + shipping;
  
  document.getElementById('cartSubtotal').textContent = `${CURRENCY}${subtotal.toFixed(2)}`;
  document.getElementById('cartShipping').textContent = shipping === 0 ? 'FREE' : `${CURRENCY}${shipping.toFixed(2)}`;
  document.getElementById('cartTotal').textContent = `${CURRENCY}${total.toFixed(2)}`;
  
  // Show/hide free shipping banner
  const freeShippingBanner = document.getElementById('freeShippingBanner');
  if (subtotal >= FREE_SHIPPING_THRESHOLD) {
    freeShippingBanner.style.display = 'flex';
  } else {
    freeShippingBanner.style.display = 'none';
  }
}

// Update Quantity
function updateQuantity(productId, size, change) {
  const item = cart.find(item => item.id === productId && item.size === size);
  
  if (item) {
    item.quantity += change;
    
    if (item.quantity <= 0) {
      removeFromCart(productId, size);
    } else if (item.quantity > MAX_QUANTITY_PER_ITEM) {
      item.quantity = MAX_QUANTITY_PER_ITEM;
    }
    
    updateCartUI();
  }
}

// Remove from Cart
function removeFromCart(productId, size) {
  cart = cart.filter(item => !(item.id === productId && item.size === size));
  updateCartUI();
  showToast('Item removed from cart');
}

// Open Cart
function openCart() {
  document.getElementById('cartPanel').classList.add('active');
  document.getElementById('cartOverlay').classList.add('active');
  document.body.style.overflow = 'hidden';
}

// Close Cart
function closeCart() {
  document.getElementById('cartPanel').classList.remove('active');
  document.getElementById('cartOverlay').classList.remove('active');
  document.body.style.overflow = '';
}

// Show Toast Notification
function showToast(message) {
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toastMessage');
  
  toastMessage.textContent = message;
  toast.classList.add('show');
  
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

// Checkout
function checkout() {
  if (cart.length === 0) {
    showToast('Your cart is empty');
    return;
  }
  
  closeCart();
  navigateToCheckout();
}

// Navigate to Checkout Page
function navigateToCheckout() {
  currentPage = 'checkout';
  document.body.classList.add('checkout-mode');
  document.getElementById('checkoutPage').classList.add('active');
  renderCheckoutSummary();
  window.scrollTo(0, 0);
}

// Return to Cart
function returnToCart() {
  // Navigate back to shop page
  currentPage = 'shop';
  document.body.classList.remove('checkout-mode');
  document.getElementById('checkoutPage').classList.remove('active');
  
  // Scroll to top for smooth transition
  window.scrollTo(0, 0);
  
  // Small delay to ensure page transition completes before opening cart
  setTimeout(() => {
    openCart();
  }, 100);
  
  // Show toast notification
  showToast('Returned to cart');
}

// Populate Form Options
function populateFormOptions() {
  // Populate countries
  const countrySelect = document.getElementById('country');
  countries.forEach(country => {
    const option = document.createElement('option');
    option.value = country;
    option.textContent = country;
    if (country === 'India') option.selected = true;
    countrySelect.appendChild(option);
  });

  // Populate states
  const stateSelect = document.getElementById('state');
  indianStates.forEach(state => {
    const option = document.createElement('option');
    option.value = state;
    option.textContent = state;
    stateSelect.appendChild(option);
  });

  // Populate banks
  const bankSelect = document.getElementById('bankSelect');
  banks.forEach(bank => {
    const option = document.createElement('option');
    option.value = bank;
    option.textContent = bank;
    bankSelect.appendChild(option);
  });

  // Render shipping methods
  renderShippingMethods();

  // Render payment methods
  renderPaymentMethods();

  // Render wallet options
  renderWalletOptions();
}

// Render Shipping Methods
function renderShippingMethods() {
  const container = document.getElementById('shippingMethods');
  container.innerHTML = shippingMethods.map((method, index) => {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const isFree = method.price === 0 || (method.freeThreshold && subtotal >= method.freeThreshold);
    const price = isFree ? 'FREE' : `${CURRENCY}${method.price.toFixed(2)}`;
    
    return `
      <div class="shipping-method ${index === 0 ? 'selected' : ''}" onclick="selectShippingMethod('${method.id}')">
        <input type="radio" name="shipping" value="${method.id}" ${index === 0 ? 'checked' : ''}>
        <div class="shipping-method-info">
          <div class="shipping-method-name">${method.name}</div>
          <div class="shipping-method-duration">${method.duration}</div>
        </div>
        <div class="shipping-method-price">${price}</div>
      </div>
    `;
  }).join('');

  // Select first by default
  if (shippingMethods.length > 0) {
    checkoutData.shippingMethod = shippingMethods[0];
  }
}

// Select Shipping Method
function selectShippingMethod(methodId) {
  checkoutData.shippingMethod = shippingMethods.find(m => m.id === methodId);
  
  // Update UI
  document.querySelectorAll('.shipping-method').forEach(el => el.classList.remove('selected'));
  event.currentTarget.classList.add('selected');
  
  // Update totals
  updateCheckoutTotals();
}

// Render Checkout Summary
function renderCheckoutSummary() {
  const container = document.getElementById('checkoutSummaryItems');
  container.innerHTML = cart.map(item => `
    <div class="summary-item">
      <img src="${item.image}" alt="${item.name}" class="summary-item-image">
      <div class="summary-item-details">
        <div class="summary-item-name">${item.name}</div>
        <div class="summary-item-meta">${item.color} • Size ${item.size} • Qty: ${item.quantity}</div>
        <div class="summary-item-price">${CURRENCY}${(item.price * item.quantity).toFixed(2)}</div>
      </div>
    </div>
  `).join('');

  updateCheckoutTotals();
}

// Update Checkout Totals
function updateCheckoutTotals() {
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  
  // Calculate shipping
  let shipping = 0;
  if (checkoutData.shippingMethod) {
    if (checkoutData.shippingMethod.freeThreshold && subtotal >= checkoutData.shippingMethod.freeThreshold) {
      shipping = 0;
    } else {
      shipping = checkoutData.shippingMethod.price;
    }
  }
  
  const tax = (subtotal + shipping) * TAX_RATE;
  const discount = checkoutData.discount || 0;
  const total = subtotal + shipping + tax - discount;

  document.getElementById('checkoutSubtotal').textContent = `${CURRENCY}${subtotal.toFixed(2)}`;
  document.getElementById('checkoutShipping').textContent = shipping === 0 ? 'FREE' : `${CURRENCY}${shipping.toFixed(2)}`;
  document.getElementById('checkoutTax').textContent = `${CURRENCY}${tax.toFixed(2)}`;
  document.getElementById('checkoutTotal').textContent = `${CURRENCY}${total.toFixed(2)}`;

  if (discount > 0) {
    document.getElementById('discountRow').style.display = 'flex';
    document.getElementById('checkoutDiscount').textContent = `-${CURRENCY}${discount.toFixed(2)}`;
  }
}

// Apply Promo Code
function applyPromoCode() {
  const input = document.getElementById('promoCode');
  const code = input.value.trim().toUpperCase();
  
  const promo = promoCodes.find(p => p.code === code);
  
  if (!promo) {
    showToast('Invalid promo code');
    return;
  }
  
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  
  if (promo.type === 'percentage') {
    checkoutData.discount = subtotal * (promo.discount / 100);
  } else {
    checkoutData.discount = promo.discount;
  }
  
  checkoutData.promoCode = promo;
  updateCheckoutTotals();
  showToast(`Promo code applied! You saved ${CURRENCY}${checkoutData.discount.toFixed(2)}`);
  input.disabled = true;
}

// Setup Checkout Form
function setupCheckoutForm() {
  const form = document.getElementById('checkoutForm');
  const continueBtn = document.getElementById('continueToPaymentBtn');
  const agreeTerms = document.getElementById('agreeTerms');
  const sameAsShipping = document.getElementById('sameAsShipping');

  // Real-time validation
  const requiredFields = ['email', 'phone', 'firstName', 'lastName', 'address1', 'city', 'state', 'postalCode', 'country'];
  
  requiredFields.forEach(fieldId => {
    const field = document.getElementById(fieldId);
    if (field) {
      field.addEventListener('input', () => {
        validateField(field);
        checkFormValidity();
      });
      field.addEventListener('blur', () => validateField(field));
    }
  });

  agreeTerms.addEventListener('change', checkFormValidity);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    if (validateCheckoutForm()) {
      saveCheckoutData();
      navigateToPayment();
    }
  });
}

// Validate Field
function validateField(field) {
  const errorSpan = document.getElementById(field.id + 'Error');
  let isValid = true;
  let errorMessage = '';

  if (field.hasAttribute('required') && !field.value.trim()) {
    isValid = false;
    errorMessage = 'This field is required';
  } else if (field.type === 'email' && field.value) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(field.value)) {
      isValid = false;
      errorMessage = 'Please enter a valid email address';
    }
  } else if (field.id === 'phone' && field.value) {
    const phoneRegex = /^[+]?[0-9]{10,}$/;
    if (!phoneRegex.test(field.value.replace(/[\s-]/g, ''))) {
      isValid = false;
      errorMessage = 'Please enter a valid phone number';
    }
  } else if (field.id === 'postalCode' && field.value) {
    const postalRegex = /^[0-9]{6}$/;
    if (!postalRegex.test(field.value)) {
      isValid = false;
      errorMessage = 'Please enter a valid 6-digit postal code';
    }
  }

  if (errorSpan) {
    errorSpan.textContent = errorMessage;
  }
  
  if (isValid) {
    field.classList.remove('error');
  } else {
    field.classList.add('error');
  }

  return isValid;
}

// Check Form Validity
function checkFormValidity() {
  const form = document.getElementById('checkoutForm');
  const continueBtn = document.getElementById('continueToPaymentBtn');
  const agreeTerms = document.getElementById('agreeTerms');
  
  const requiredFields = ['email', 'phone', 'firstName', 'lastName', 'address1', 'city', 'state', 'postalCode', 'country'];
  
  let allValid = requiredFields.every(fieldId => {
    const field = document.getElementById(fieldId);
    return field && field.value.trim() !== '';
  });
  
  allValid = allValid && agreeTerms.checked;
  
  continueBtn.disabled = !allValid;
}

// Validate Checkout Form
function validateCheckoutForm() {
  const requiredFields = ['email', 'phone', 'firstName', 'lastName', 'address1', 'city', 'state', 'postalCode', 'country'];
  
  let allValid = true;
  
  requiredFields.forEach(fieldId => {
    const field = document.getElementById(fieldId);
    if (field && !validateField(field)) {
      allValid = false;
    }
  });
  
  return allValid;
}

// Save Checkout Data
function saveCheckoutData() {
  checkoutData.contact = {
    email: document.getElementById('email').value,
    phone: document.getElementById('phone').value
  };
  
  checkoutData.shipping = {
    firstName: document.getElementById('firstName').value,
    lastName: document.getElementById('lastName').value,
    address1: document.getElementById('address1').value,
    address2: document.getElementById('address2').value,
    city: document.getElementById('city').value,
    state: document.getElementById('state').value,
    postalCode: document.getElementById('postalCode').value,
    country: document.getElementById('country').value
  };
  
  const sameAsShipping = document.getElementById('sameAsShipping').checked;
  if (sameAsShipping) {
    checkoutData.billing = { ...checkoutData.shipping };
  }
}

// Navigate to Payment
function navigateToPayment() {
  currentPage = 'payment';
  document.getElementById('checkoutPage').classList.remove('active');
  document.getElementById('paymentPage').classList.add('active');
  renderPaymentSummary();
  window.scrollTo(0, 0);
}

// Back to Checkout
function backToCheckout() {
  currentPage = 'checkout';
  document.getElementById('paymentPage').classList.remove('active');
  document.getElementById('checkoutPage').classList.add('active');
  window.scrollTo(0, 0);
}

// Render Payment Methods
function renderPaymentMethods() {
  const container = document.getElementById('paymentMethods');
  container.innerHTML = paymentMethods.map(method => `
    <div class="payment-method" onclick="selectPaymentMethod('${method.id}')">
      <div class="payment-method-icon">${method.icon}</div>
      <div class="payment-method-name">${method.name}</div>
      <div class="payment-method-description">${method.description}</div>
    </div>
  `).join('');
}

// Select Payment Method
function selectPaymentMethod(methodId) {
  paymentData.method = methodId;
  
  // Update UI
  document.querySelectorAll('.payment-method').forEach(el => el.classList.remove('selected'));
  event.currentTarget.classList.add('selected');
  
  // Hide all forms
  document.querySelectorAll('.payment-form-content').forEach(el => el.style.display = 'none');
  
  // Show selected form
  const formMap = {
    'card': 'cardPaymentForm',
    'upi': 'upiPaymentForm',
    'netbanking': 'netbankingPaymentForm',
    'wallet': 'walletPaymentForm',
    'cod': 'codPaymentForm'
  };
  
  const formId = formMap[methodId];
  if (formId) {
    document.getElementById(formId).style.display = 'block';
  }
  
  checkPaymentValidity();
}

// Render Wallet Options
function renderWalletOptions() {
  const container = document.getElementById('walletOptions');
  container.innerHTML = wallets.map(wallet => `
    <div class="wallet-option" onclick="selectWallet('${wallet.name}')">
      <span>👛</span>
      <span>${wallet.name}</span>
    </div>
  `).join('');
}

// Select Wallet
function selectWallet(walletName) {
  paymentData.details.wallet = walletName;
  
  document.querySelectorAll('.wallet-option').forEach(el => el.classList.remove('selected'));
  event.currentTarget.classList.add('selected');
  
  checkPaymentValidity();
}

// Setup Payment Form
function setupPaymentForm() {
  // Card number formatting
  const cardNumber = document.getElementById('cardNumber');
  if (cardNumber) {
    cardNumber.addEventListener('input', (e) => {
      let value = e.target.value.replace(/\s/g, '');
      let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
      e.target.value = formattedValue;
      checkPaymentValidity();
    });
  }

  // Card expiry formatting
  const cardExpiry = document.getElementById('cardExpiry');
  if (cardExpiry) {
    cardExpiry.addEventListener('input', (e) => {
      let value = e.target.value.replace(/\D/g, '');
      if (value.length >= 2) {
        value = value.slice(0, 2) + '/' + value.slice(2, 4);
      }
      e.target.value = value;
      checkPaymentValidity();
    });
  }

  // Add validation listeners
  ['cardName', 'cardCVV', 'upiId', 'bankSelect', 'walletPhone', 'codPhone'].forEach(fieldId => {
    const field = document.getElementById(fieldId);
    if (field) {
      field.addEventListener('input', checkPaymentValidity);
    }
  });
}

// Check Payment Validity
function checkPaymentValidity() {
  const payNowBtn = document.getElementById('payNowBtn');
  let isValid = false;

  if (!paymentData.method) {
    payNowBtn.disabled = true;
    return;
  }

  switch (paymentData.method) {
    case 'card':
      const cardNumber = document.getElementById('cardNumber').value.replace(/\s/g, '');
      const cardName = document.getElementById('cardName').value;
      const cardExpiry = document.getElementById('cardExpiry').value;
      const cardCVV = document.getElementById('cardCVV').value;
      isValid = cardNumber.length >= 15 && cardName && cardExpiry.length === 5 && cardCVV.length >= 3;
      break;
    
    case 'upi':
      const upiId = document.getElementById('upiId').value;
      isValid = upiId.includes('@');
      break;
    
    case 'netbanking':
      const bank = document.getElementById('bankSelect').value;
      isValid = bank !== '';
      break;
    
    case 'wallet':
      const walletPhone = document.getElementById('walletPhone').value;
      isValid = paymentData.details.wallet && walletPhone.length >= 10;
      break;
    
    case 'cod':
      const codPhone = document.getElementById('codPhone').value;
      isValid = codPhone.length >= 10;
      break;
  }

  payNowBtn.disabled = !isValid;
}

// Verify UPI
function verifyUPI() {
  const upiId = document.getElementById('upiId').value;
  if (upiId.includes('@')) {
    showToast('UPI ID verified successfully!');
  } else {
    showToast('Invalid UPI ID format');
  }
}

// Render Payment Summary
function renderPaymentSummary() {
  // Update shipping address
  const shippingAddr = checkoutData.shipping;
  const addressText = `${shippingAddr.firstName} ${shippingAddr.lastName}, ${shippingAddr.address1}, ${shippingAddr.city}, ${shippingAddr.state} ${shippingAddr.postalCode}, ${shippingAddr.country}`;
  document.getElementById('paymentShippingAddress').textContent = addressText;
  
  // Update shipping method
  if (checkoutData.shippingMethod) {
    document.getElementById('paymentShippingMethod').textContent = `${checkoutData.shippingMethod.name} (${checkoutData.shippingMethod.duration})`;
  }
  
  // Render items
  const container = document.getElementById('paymentSummaryItems');
  container.innerHTML = cart.map(item => `
    <div class="summary-item">
      <img src="${item.image}" alt="${item.name}" class="summary-item-image">
      <div class="summary-item-details">
        <div class="summary-item-name">${item.name}</div>
        <div class="summary-item-meta">${item.color} • Size ${item.size} • Qty: ${item.quantity}</div>
        <div class="summary-item-price">${CURRENCY}${(item.price * item.quantity).toFixed(2)}</div>
      </div>
    </div>
  `).join('');
  
  updatePaymentTotals();
}

// Update Payment Totals
function updatePaymentTotals() {
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  
  let shipping = 0;
  if (checkoutData.shippingMethod) {
    if (checkoutData.shippingMethod.freeThreshold && subtotal >= checkoutData.shippingMethod.freeThreshold) {
      shipping = 0;
    } else {
      shipping = checkoutData.shippingMethod.price;
    }
  }
  
  // Add COD charges if applicable
  if (paymentData.method === 'cod') {
    shipping += 40;
  }
  
  const tax = (subtotal + shipping) * TAX_RATE;
  const discount = checkoutData.discount || 0;
  const total = subtotal + shipping + tax - discount;

  document.getElementById('paymentSubtotal').textContent = `${CURRENCY}${subtotal.toFixed(2)}`;
  document.getElementById('paymentShipping').textContent = shipping === 0 ? 'FREE' : `${CURRENCY}${shipping.toFixed(2)}`;
  document.getElementById('paymentTax').textContent = `${CURRENCY}${tax.toFixed(2)}`;
  document.getElementById('paymentTotal').textContent = `${CURRENCY}${total.toFixed(2)}`;

  if (discount > 0) {
    document.getElementById('paymentDiscountRow').style.display = 'flex';
    document.getElementById('paymentDiscount').textContent = `-${CURRENCY}${discount.toFixed(2)}`;
  }
}

// Process Payment
function processPayment() {
  // Save payment details
  switch (paymentData.method) {
    case 'card':
      paymentData.details = {
        cardNumber: '****' + document.getElementById('cardNumber').value.slice(-4),
        cardName: document.getElementById('cardName').value
      };
      break;
    case 'upi':
      paymentData.details = { upiId: document.getElementById('upiId').value };
      break;
    case 'netbanking':
      paymentData.details = { bank: document.getElementById('bankSelect').value };
      break;
    case 'wallet':
      paymentData.details.phone = document.getElementById('walletPhone').value;
      break;
    case 'cod':
      paymentData.details = { phone: document.getElementById('codPhone').value };
      break;
  }
  
  // Show loading
  const loadingOverlay = document.getElementById('loadingOverlay');
  loadingOverlay.classList.add('active');
  
  // Simulate payment processing
  setTimeout(() => {
    loadingOverlay.classList.remove('active');
    navigateToConfirmation();
  }, 2500);
}

// Navigate to Confirmation
function navigateToConfirmation() {
  currentPage = 'confirmation';
  document.getElementById('paymentPage').classList.remove('active');
  document.getElementById('confirmationPage').classList.add('active');
  renderConfirmation();
  window.scrollTo(0, 0);
}

// Render Confirmation
function renderConfirmation() {
  // Generate order number
  const orderNumber = 'ORD' + Date.now().toString().slice(-8);
  document.getElementById('orderNumber').textContent = orderNumber;
  
  // Calculate delivery date
  const deliveryDays = checkoutData.shippingMethod.duration.match(/\d+/)?.[0] || 7;
  const deliveryDate = new Date();
  deliveryDate.setDate(deliveryDate.getDate() + parseInt(deliveryDays));
  document.getElementById('deliveryDate').textContent = deliveryDate.toLocaleDateString('en-IN', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });
  
  // Render items
  const container = document.getElementById('confirmationSummaryItems');
  container.innerHTML = cart.map(item => `
    <div class="summary-item">
      <img src="${item.image}" alt="${item.name}" class="summary-item-image">
      <div class="summary-item-details">
        <div class="summary-item-name">${item.name}</div>
        <div class="summary-item-meta">${item.color} • Size ${item.size} • Qty: ${item.quantity}</div>
        <div class="summary-item-price">${CURRENCY}${(item.price * item.quantity).toFixed(2)}</div>
      </div>
    </div>
  `).join('');
  
  // Shipping address
  const shippingAddr = checkoutData.shipping;
  const addressText = `${shippingAddr.firstName} ${shippingAddr.lastName}<br>${shippingAddr.address1}<br>${shippingAddr.city}, ${shippingAddr.state} ${shippingAddr.postalCode}<br>${shippingAddr.country}`;
  document.getElementById('confirmationAddress').innerHTML = addressText;
  
  // Payment method
  const paymentMethod = paymentMethods.find(m => m.id === paymentData.method);
  let paymentText = paymentMethod ? paymentMethod.name : 'N/A';
  if (paymentData.method === 'card') {
    paymentText += ` ending in ${paymentData.details.cardNumber}`;
  }
  document.getElementById('confirmationPayment').textContent = paymentText;
  
  // Totals
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  let shipping = 0;
  if (checkoutData.shippingMethod) {
    if (checkoutData.shippingMethod.freeThreshold && subtotal >= checkoutData.shippingMethod.freeThreshold) {
      shipping = 0;
    } else {
      shipping = checkoutData.shippingMethod.price;
    }
  }
  if (paymentData.method === 'cod') shipping += 40;
  
  const tax = (subtotal + shipping) * TAX_RATE;
  const discount = checkoutData.discount || 0;
  const total = subtotal + shipping + tax - discount;

  document.getElementById('confirmationSubtotal').textContent = `${CURRENCY}${subtotal.toFixed(2)}`;
  document.getElementById('confirmationShipping').textContent = shipping === 0 ? 'FREE' : `${CURRENCY}${shipping.toFixed(2)}`;
  document.getElementById('confirmationTax').textContent = `${CURRENCY}${tax.toFixed(2)}`;
  document.getElementById('confirmationTotal').textContent = `${CURRENCY}${total.toFixed(2)}`;
}

// Continue Shopping
function continueShopping() {
  // Reset everything
  cart = [];
  checkoutData = {
    contact: {},
    shipping: {},
    billing: {},
    shippingMethod: null,
    promoCode: null,
    discount: 0
  };
  paymentData = {
    method: null,
    details: {}
  };
  
  currentPage = 'shop';
  document.body.classList.remove('checkout-mode');
  document.getElementById('confirmationPage').classList.remove('active');
  updateCartUI();
  window.scrollTo(0, 0);
}

// View Order Details
function viewOrderDetails() {
  showToast('Order details would be displayed here in a real application');
}

// Navigation helpers
function navigateToHome(event) {
  if (event) event.preventDefault();
  window.location.hash = '';
}

function navigateToShop(event) {
  if (event) event.preventDefault();
  window.location.hash = '';
  setTimeout(() => {
    const shopSection = document.getElementById('shop');
    if (shopSection) {
      shopSection.scrollIntoView({ behavior: 'smooth' });
    }
  }, 100);
}

function navigateToAbout(event) {
  if (event) event.preventDefault();
  window.location.hash = '#about';
}

function navigateToContact(event) {
  if (event) event.preventDefault();
  window.location.hash = '#contact';
}

// Contact form validation and submission
let contactFormState = {
  name: { valid: false, touched: false },
  email: { valid: false, touched: false },
  phone: { valid: true, touched: false },
  subject: { valid: false, touched: false },
  message: { valid: false, touched: false }
};

function setupContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  
  const nameField = document.getElementById('contactName');
  const emailField = document.getElementById('contactEmail');
  const phoneField = document.getElementById('contactPhone');
  const subjectField = document.getElementById('contactSubject');
  const messageField = document.getElementById('contactMessage');
  const submitBtn = document.getElementById('contactSubmitBtn');
  
  // Name validation
  nameField.addEventListener('blur', () => validateContactField('name'));
  nameField.addEventListener('input', () => {
    contactFormState.name.touched = true;
    validateContactField('name');
    updateSubmitButton();
  });
  
  // Email validation
  emailField.addEventListener('blur', () => validateContactField('email'));
  emailField.addEventListener('input', () => {
    contactFormState.email.touched = true;
    validateContactField('email');
    updateSubmitButton();
  });
  
  // Phone validation (optional)
  phoneField.addEventListener('blur', () => validateContactField('phone'));
  phoneField.addEventListener('input', () => {
    contactFormState.phone.touched = true;
    validateContactField('phone');
    updateSubmitButton();
  });
  
  // Subject validation
  subjectField.addEventListener('blur', () => validateContactField('subject'));
  subjectField.addEventListener('change', () => {
    contactFormState.subject.touched = true;
    validateContactField('subject');
    updateSubmitButton();
  });
  
  // Message validation with character counter
  messageField.addEventListener('input', () => {
    contactFormState.message.touched = true;
    const charCount = messageField.value.length;
    const charCountElem = document.getElementById('charCount');
    charCountElem.textContent = charCount;
    
    // Update counter color
    const counterElem = charCountElem.parentElement;
    if (charCount > 500) {
      counterElem.classList.add('error');
      counterElem.classList.remove('warning');
    } else if (charCount > 450) {
      counterElem.classList.add('warning');
      counterElem.classList.remove('error');
    } else {
      counterElem.classList.remove('warning', 'error');
    }
    
    validateContactField('message');
    updateSubmitButton();
  });
  
  messageField.addEventListener('blur', () => validateContactField('message'));
  
  // Form submission
  form.addEventListener('submit', handleContactFormSubmit);
}

function validateContactField(fieldName) {
  const nameField = document.getElementById('contactName');
  const emailField = document.getElementById('contactEmail');
  const phoneField = document.getElementById('contactPhone');
  const subjectField = document.getElementById('contactSubject');
  const messageField = document.getElementById('contactMessage');
  
  let isValid = false;
  let errorMessage = '';
  let field = null;
  let errorSpan = null;
  
  switch (fieldName) {
    case 'name':
      field = nameField;
      errorSpan = document.getElementById('contactNameError');
      const nameValue = field.value.trim();
      if (nameValue.length === 0) {
        errorMessage = 'Please enter your name (minimum 2 characters)';
      } else if (nameValue.length < 2) {
        errorMessage = 'Name must be at least 2 characters';
      } else {
        isValid = true;
      }
      break;
      
    case 'email':
      field = emailField;
      errorSpan = document.getElementById('contactEmailError');
      const emailValue = field.value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (emailValue.length === 0) {
        errorMessage = 'Please enter a valid email address';
      } else if (!emailRegex.test(emailValue)) {
        errorMessage = 'Please enter a valid email address';
      } else {
        isValid = true;
      }
      break;
      
    case 'phone':
      field = phoneField;
      errorSpan = document.getElementById('contactPhoneError');
      const phoneValue = field.value.trim();
      if (phoneValue.length === 0) {
        isValid = true; // Phone is optional
      } else {
        const phoneRegex = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;
        if (phoneRegex.test(phoneValue.replace(/[\s-]/g, ''))) {
          isValid = true;
        } else {
          errorMessage = 'Please enter a valid 10-digit phone number';
        }
      }
      break;
      
    case 'subject':
      field = subjectField;
      errorSpan = document.getElementById('contactSubjectError');
      if (field.value === '') {
        errorMessage = 'Please select a subject';
      } else {
        isValid = true;
      }
      break;
      
    case 'message':
      field = messageField;
      errorSpan = document.getElementById('contactMessageError');
      const messageValue = field.value.trim();
      if (messageValue.length === 0) {
        errorMessage = 'Message must be between 10 and 500 characters';
      } else if (messageValue.length < 10) {
        errorMessage = 'Message must be at least 10 characters';
      } else if (messageValue.length > 500) {
        errorMessage = 'Message must not exceed 500 characters';
      } else {
        isValid = true;
      }
      break;
  }
  
  // Update field state
  contactFormState[fieldName].valid = isValid;
  
  // Update UI
  if (errorSpan) {
    errorSpan.textContent = errorMessage;
  }
  
  if (field) {
    if (isValid && contactFormState[fieldName].touched) {
      field.classList.remove('invalid');
      field.classList.add('valid');
    } else if (!isValid && contactFormState[fieldName].touched) {
      field.classList.remove('valid');
      field.classList.add('invalid');
    } else {
      field.classList.remove('valid', 'invalid');
    }
  }
  
  return isValid;
}

function updateSubmitButton() {
  const submitBtn = document.getElementById('contactSubmitBtn');
  const allValid = contactFormState.name.valid &&
                   contactFormState.email.valid &&
                   contactFormState.phone.valid &&
                   contactFormState.subject.valid &&
                   contactFormState.message.valid;
  
  submitBtn.disabled = !allValid;
}

function handleContactFormSubmit(event) {
  event.preventDefault();
  
  // Validate all fields
  const allValid = ['name', 'email', 'phone', 'subject', 'message'].every(field => {
    contactFormState[field].touched = true;
    return validateContactField(field);
  });
  
  if (!allValid) {
    showToast('Please correct the errors below');
    return;
  }
  
  // Get form values
  const formData = {
    name: document.getElementById('contactName').value.trim(),
    email: document.getElementById('contactEmail').value.trim(),
    phone: document.getElementById('contactPhone').value.trim(),
    subject: document.getElementById('contactSubject').value,
    message: document.getElementById('contactMessage').value.trim()
  };
  
  // Show loading state
  const submitBtn = document.getElementById('contactSubmitBtn');
  const btnText = document.getElementById('submitBtnText');
  const btnLoading = document.getElementById('submitBtnLoading');
  
  submitBtn.disabled = true;
  btnText.style.display = 'none';
  btnLoading.style.display = 'inline';
  
  // Simulate email sending
  setTimeout(() => {
    // Create email object for simulation
    const emailData = {
      to: 'support@hoodify.com',
      from: formData.email,
      subject: formData.subject,
      body: {
        name: formData.name,
        email: formData.email,
        phone: formData.phone || 'Not provided',
        message: formData.message
      },
      timestamp: new Date().toISOString()
    };
    
    // Log to console (simulating email send)
    console.log('=== EMAIL SIMULATION ===');
    console.log('Email would be sent with the following details:');
    console.log(JSON.stringify(emailData, null, 2));
    console.log('========================');
    
    // Reset loading state
    btnText.style.display = 'inline';
    btnLoading.style.display = 'none';
    
    // Show success modal
    const successMessage = `Thank you for contacting us! We've received your message and will get back to you within 24 hours at ${formData.email}.`;
    document.getElementById('successModalMessage').textContent = successMessage;
    document.getElementById('successModal').style.display = 'flex';
    
    // Clear form
    document.getElementById('contactForm').reset();
    document.getElementById('charCount').textContent = '0';
    
    // Reset form state
    contactFormState = {
      name: { valid: false, touched: false },
      email: { valid: false, touched: false },
      phone: { valid: true, touched: false },
      subject: { valid: false, touched: false },
      message: { valid: false, touched: false }
    };
    
    // Remove validation classes
    document.querySelectorAll('.form-control').forEach(field => {
      field.classList.remove('valid', 'invalid');
    });
    
    submitBtn.disabled = true;
  }, 2500);
}

function closeSuccessModal() {
  document.getElementById('successModal').style.display = 'none';
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

// Update cart display to use rupee symbol
function updateCartTotals() {
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const total = subtotal + shipping;
  
  document.getElementById('cartSubtotal').textContent = `${CURRENCY}${subtotal.toFixed(2)}`;
  document.getElementById('cartShipping').textContent = shipping === 0 ? 'FREE' : `${CURRENCY}${shipping.toFixed(2)}`;
  document.getElementById('cartTotal').textContent = `${CURRENCY}${total.toFixed(2)}`;
  
  // Show/hide free shipping banner
  const freeShippingBanner = document.getElementById('freeShippingBanner');
  if (subtotal >= FREE_SHIPPING_THRESHOLD) {
    freeShippingBanner.style.display = 'flex';
  } else {
    freeShippingBanner.style.display = 'none';
  }
}