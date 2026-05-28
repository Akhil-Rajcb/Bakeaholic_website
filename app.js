// ==========================================================================
// Bakeaholic Interactive Script & Cart Engine
// Contains 30 Premium Cakes Data, Interactive Search/Filters, Cart Logic
// ==========================================================================

// 1. Data Source: 30 Exquisite Cakes matching the provided flyer prices
const CAKES_DATA = [
    {
        id: "vanila",
        name: "Vanilla Cake",
        price: 450,
        category: "Classics",
        tag: "Classic",
        image: "assets/vanilla_cake.png",
        description: "Soft and airy double-layered rich vanilla sponge, whipped vanilla bean custard frosting."
    },
    {
        id: "black-forest",
        name: "Black Forest",
        price: 500,
        category: "Classics",
        tag: "Bestseller",
        image: "assets/black_forest.png",
        description: "Decadent dark chocolate layers soaked in cherry syrup, frosted with fresh whipped cream and rich chocolate flakes."
    },
    {
        id: "white-forest",
        name: "White Forest",
        price: 500,
        category: "Classics",
        tag: "Sweet Cream",
        image: "assets/white_forest.png",
        description: "Vanilla sponge layers filled with chopped red cherries, white chocolate curls, and sweet whipped cream."
    },
    {
        id: "pista-cake",
        name: "Pista Cake",
        price: 650,
        category: "Classics",
        tag: "Nuts Delight",
        image: "assets/pista_cake.png",
        description: "Moist sponge infused with fresh roasted pistachios, frosted with silky pistachio buttercream."
    },
    {
        id: "mango-cake",
        name: "Mango Cake",
        price: 650,
        category: "Fruity",
        tag: "Seasonal Special",
        image: "assets/mango_cake.png",
        description: "Freshly prepared vanilla sponge layered with pure sweet Alphonso mango coulis and fresh cream."
    },
    {
        id: "pineapple-cake",
        name: "Pineapple Cake",
        price: 650,
        category: "Fruity",
        tag: "Tropical",
        image: "assets/pineapple_cake.png",
        description: "Traditional moist cake layered with tart caramelized pineapple compote and vanilla whipped cream."
    },
    {
        id: "orange-cake",
        name: "Orange Cake",
        price: 650,
        category: "Fruity",
        tag: "Tangy",
        image: "assets/orange_cake.png",
        description: "Zesty, citrusy sponge baked with fresh orange juice and layered with cream cheese."
    },
    {
        id: "strawberry-cake",
        name: "Strawberry Cake",
        price: 700,
        category: "Fruity",
        tag: "Fresh Berry",
        image: "assets/strawberry_cake.png",
        description: "Beautiful pink strawberry sponge layers packed with fresh local strawberry preserves and cream."
    },
    {
        id: "blueberry-cake",
        name: "Blueberry Cake",
        price: 750,
        category: "Fruity",
        tag: "Exotic Berry",
        image: "assets/blueberry_cake.png",
        description: "Gourmet cake filled with sweet wild blueberry compote and light cream cheese frosting."
    },
    {
        id: "red-velvet",
        name: "Red Velvet",
        price: 800,
        category: "Velvet",
        tag: "Luxurious",
        image: "assets/red_velvet.png",
        description: "Deep crimson cocoa-infused velvet sponge, layered with our signature tang-sweet cream cheese frosting."
    },
    {
        id: "green-velvet",
        name: "Green Velvet",
        price: 800,
        category: "Velvet",
        tag: "Signature",
        image: "assets/green_velvet.png",
        description: "A gorgeous green velvet sponge carrying a light vanilla-cocoa balance, frosted with luxury cream cheese."
    },
    {
        id: "butter-scotch",
        name: "Butter Scotch",
        price: 800,
        category: "Classics",
        tag: "Crunchy Sweet",
        image: "assets/butter_scotch.png",
        description: "Caramel sponge layered with butterscotch cream and packed with crunchy butterscotch praline pieces."
    },
    {
        id: "chocolate-truffle",
        name: "Chocolate Truffle",
        price: 800,
        category: "Chocolate",
        tag: "Chef's Special",
        image: "assets/chocolate_truffle.png",
        description: "Dense, moist dark chocolate cake layered with satin-smooth chocolate ganache. A chocolate lover's dream."
    },
    {
        id: "carrammel-cake",
        name: "Caramel Cake",
        price: 800,
        category: "Classics",
        tag: "Golden Toffee",
        image: "assets/caramel_cake.png",
        description: "Rich butter cake soaked with dynamic, home-brewed salted caramel sauce and caramel whipped frosting."
    },
    {
        id: "nutty-bubble",
        name: "Nutty Bubble",
        price: 800,
        category: "Chocolate",
        tag: "Crunchy Nuts",
        image: "assets/nutty_bubble.png",
        description: "Rich chocolate cake with floating roasted bubble-peanuts, chocolate chips, and Nutella swirls."
    },
    {
        id: "spanish-delight",
        name: "Spanish Delight",
        price: 800,
        category: "Chocolate",
        tag: "Creamy Nut",
        image: "assets/spanish_delight.png",
        description: "Elegantly baked Spanish-style cocoa sponge layered with rich cashew cream and caramelized nuts."
    },
    {
        id: "milky-nut",
        name: "Milky Nut",
        price: 800,
        category: "Classics",
        tag: "Creamy White",
        image: "assets/milky_nut.png",
        description: "Condensed milk sponge layered with toasted almond flakes, cashews, and a white chocolate cream mousse."
    },
    {
        id: "oreo-cake",
        name: "Oreo Cake",
        price: 800,
        category: "Chocolate",
        tag: "Kids Favorite",
        image: "assets/oreo_cake.png",
        description: "Crushed Oreo cookie crumbs folded into rich chocolate cake, frosted with Cookies & Cream frosting."
    },
    {
        id: "choco-nut",
        name: "Choco Nut",
        price: 800,
        category: "Chocolate",
        tag: "Royal Crunch",
        image: "assets/choco_nut.png",
        description: "Dark chocolate cake packed with whole roasted hazelnuts, almonds, and smooth ganache layers."
    },
    {
        id: "vancho-cake",
        name: "Vancho Cake",
        price: 800,
        category: "Velvet",
        tag: "Dual Layer",
        image: "assets/vancho_cake.png",
        description: "Alternating layers of chocolate and vanilla sponge, filled with milk chocolate and white chocolate ganache."
    },
    {
        id: "tender-coconut",
        name: "Tender Coconut",
        price: 800,
        category: "Fruity",
        tag: "Light & Fresh",
        image: "assets/tender_coconut.png",
        description: "Heavenly light vanilla sponge layered with pure tender coconut pulp and sweetened coconut milk cream."
    },
    {
        id: "cassatta-cake",
        name: "Cassatta Cake",
        price: 800,
        category: "Fruity",
        tag: "Multi-Flavor",
        image: "assets/cassatta_cake.png",
        description: "Traditional design layered with candied orange peel, strawberry preserves, and nutty vanilla cream layers."
    },
    {
        id: "redbee-cake",
        name: "RedBee Cake",
        price: 850,
        category: "Classics",
        tag: "Specialty",
        image: "assets/redbee_cake.png",
        description: "Red honey-dusted vanilla sponge layered with caramelized cream, strawberries, and sweet white chocolate."
    },
    {
        id: "honey-cake",
        name: "Honey Cake",
        price: 850,
        category: "Fruity",
        tag: "Soft & Sweet",
        image: "assets/honey_cake.png",
        description: "Spiced Russian-style honey layers soaked in hot honey syrup, frosted with sweetened whipped cream."
    },
    {
        id: "choco-red-velvet",
        name: "Choco Red Velvet",
        price: 850,
        category: "Velvet",
        tag: "Indulgent",
        image: "assets/choco_red_velvet.png",
        description: "Gorgeous mashup: Half-cut chocolate sponge and half-cut red velvet sponge, frosted with cocoa cheese."
    },
    {
        id: "nutella-cake",
        name: "Nutella Cake",
        price: 900,
        category: "Chocolate",
        tag: "Highly Popular",
        image: "assets/nutella_cake.png",
        description: "Decadent chocolate layers heavily smothered in premium pure Italian Nutella spread and crunchy wafers."
    },
    {
        id: "kulfi-cake",
        name: "Kulfi Cake",
        price: 900,
        category: "Velvet",
        tag: "Royal Indian",
        image: "assets/kulfi_cake.png",
        description: "Rich cardamom and saffron sponge layered with home-reduced Rabdi, toasted pistachios, and kulfi cream."
    },
    {
        id: "tresleches",
        name: "Tres Leches Cake",
        price: 900,
        category: "Velvet",
        tag: "Extremely Moist",
        image: "assets/tres_leches.png",
        description: "Luxurious sponge cake soaked perfectly in three milks (whole, condensed, evaporated) topped with pure whipped cream."
    },
    {
        id: "rainbow-cake",
        name: "Rainbow Cake",
        price: 1000,
        category: "Classics",
        tag: "Celebration",
        image: "assets/rainbow_cake.png",
        description: "Six colorful layers of soft buttermilk vanilla sponge, coated in pure cream cheese frosting. A visual masterpiece."
    },
    {
        id: "kit-kat-cake",
        name: "Kit Kat Cake",
        price: 1000,
        category: "Chocolate",
        tag: "Crispy Delight",
        image: "assets/kit_kat_cake.png",
        description: "Chocolate fudge cake bordered with whole Kit Kat bars, topped with premium chocolate M&Ms and cocoa drip."
    }
];

// 2. Local State Management
let cart = [];
let activeCategory = "all";
let searchQuery = "";

// 3. Size-Based Pricing Scalers
const WEIGHT_OPTIONS = {
    "0.5": { label: "0.5 Kg", multiplier: 1.0 },
    "1.0": { label: "1.0 Kg", multiplier: 1.8 },
    "2.0": { label: "2.0 Kg", multiplier: 3.4 }
};

// 4. DOM Elements Lookup
const DOM = {
    cakesGrid: document.getElementById("cakesGrid"),
    filterPills: document.getElementById("filterPills"),
    menuSearch: document.getElementById("menuSearch"),
    clearSearch: document.getElementById("clearSearch"),
    cartTrigger: document.getElementById("cartTrigger"),
    cartBadge: document.getElementById("cartBadge"),
    cartOverlay: document.getElementById("cartOverlay"),
    cartSidebar: document.getElementById("cartSidebar"),
    cartClose: document.getElementById("cartClose"),
    cartBody: document.getElementById("cartBody"),
    cartFooter: document.getElementById("cartFooter"),
    cartSubtotal: document.getElementById("cartSubtotal"),
    cartGrandTotal: document.getElementById("cartGrandTotal"),
    checkoutBtn: document.getElementById("checkoutBtn"),
    orderType: document.getElementById("orderType"),
    deliveryDateTime: document.getElementById("deliveryDateTime"),
    customerName: document.getElementById("customerName"),
    deliveryAddress: document.getElementById("deliveryAddress"),
    addressLabel: document.getElementById("addressLabel"),
    deliveryRow: document.getElementById("deliveryRow"),
    toast: document.getElementById("toast"),
    toastMessage: document.getElementById("toastMessage"),
    menuToggle: document.getElementById("menuToggle"),
    navMenu: document.getElementById("navMenu"),
    emptyCartGoToMenu: document.getElementById("emptyCartGoToMenu")
};

// 5. Initialize the App
document.addEventListener("DOMContentLoaded", () => {
    setupDateTimeBoundaries();
    renderCakesCatalog();
    setupEventListeners();
    loadCartFromLocalStorage();
});

// 6. Set minimum date for datetime-local picker to 'today'
function setupDateTimeBoundaries() {
    const now = new Date();
    // Format to YYYY-MM-DDThh:mm
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    
    const minDateTime = `${year}-${month}-${day}T${hours}:${minutes}`;
    DOM.deliveryDateTime.setAttribute("min", minDateTime);
}

// 7. Render Cakes Catalog (Applying Active Filter & Search queries)
function renderCakesCatalog() {
    DOM.cakesGrid.innerHTML = "";
    
    // Filter by Category and Search query
    const filteredCakes = CAKES_DATA.filter(cake => {
        const matchesCategory = activeCategory === "all" || cake.category === activeCategory;
        const matchesSearch = cake.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                             cake.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                             cake.tag.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    if (filteredCakes.length === 0) {
        DOM.cakesGrid.innerHTML = `
            <div class="no-results-state">
                <i class='bx bx-search-alt'></i>
                <h3>No cakes match your search</h3>
                <p>Try searching for another flavor or browse our category sections!</p>
            </div>
        `;
        return;
    }

    filteredCakes.forEach((cake, index) => {
        const card = document.createElement("article");
        card.className = "cake-card";
        card.style.animationDelay = `${index * 0.05}s`;
        card.innerHTML = `
            <div class="cake-img-container">
                <img src="${cake.image}" alt="${cake.name}" class="cake-img" loading="lazy">
                <div class="cake-img-overlay">
                    <span class="cake-tag">${cake.tag}</span>
                </div>
            </div>
            <div class="cake-info">
                <div class="cake-header">
                    <h3 class="cake-title">${cake.name}</h3>
                    <span class="cake-price">₹${cake.price}</span>
                </div>
                <p class="cake-desc">${cake.description}</p>
                <div class="cake-footer">
                    <button class="btn btn-primary cake-btn" onclick="addToCart('${cake.id}')">
                        <i class='bx bx-plus-circle'></i> Add to Order
                    </button>
                </div>
            </div>
        `;
        DOM.cakesGrid.appendChild(card);
    });
}

// 8. Event Listeners Setup
function setupEventListeners() {
    // Navigation Toggle (Mobile)
    DOM.menuToggle.addEventListener("click", () => {
        DOM.navMenu.classList.toggle("active");
        const icon = DOM.menuToggle.querySelector("i");
        if (DOM.navMenu.classList.contains("active")) {
            icon.className = "bx bx-x";
        } else {
            icon.className = "bx bx-menu-alt-right";
        }
    });

    // Close mobile nav on click
    document.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", (e) => {
            document.querySelectorAll(".nav-link").forEach(l => l.classList.remove("active"));
            link.classList.add("active");
            DOM.navMenu.classList.remove("active");
            const icon = DOM.menuToggle.querySelector("i");
            if (icon) icon.className = "bx bx-menu-alt-right";
        });
    });

    // Search Box Listener
    DOM.menuSearch.addEventListener("input", (e) => {
        searchQuery = e.target.value.trim();
        if (searchQuery.length > 0) {
            DOM.clearSearch.style.display = "flex";
        } else {
            DOM.clearSearch.style.display = "none";
        }
        renderCakesCatalog();
    });

    // Clear Search Box
    DOM.clearSearch.addEventListener("click", () => {
        DOM.menuSearch.value = "";
        searchQuery = "";
        DOM.clearSearch.style.display = "none";
        renderCakesCatalog();
    });

    // Filter Pills Navigation
    DOM.filterPills.addEventListener("click", (e) => {
        if (e.target.classList.contains("filter-pill")) {
            document.querySelectorAll(".filter-pill").forEach(pill => pill.classList.remove("active"));
            e.target.classList.add("active");
            activeCategory = e.target.getAttribute("data-category");
            renderCakesCatalog();
        }
    });

    // Cart Sidebar Toggles
    DOM.cartTrigger.addEventListener("click", openCart);
    DOM.cartClose.addEventListener("click", closeCart);
    DOM.cartOverlay.addEventListener("click", closeCart);
    DOM.emptyCartGoToMenu.addEventListener("click", closeCart);

    // Dynamic Address Toggle based on Delivery/Pickup
    DOM.orderType.addEventListener("change", (e) => {
        const value = e.target.value;
        if (value === "pickup") {
            DOM.deliveryAddress.parentElement.style.display = "none";
            DOM.deliveryAddress.removeAttribute("required");
            DOM.deliveryRow.style.display = "none";
        } else {
            DOM.deliveryAddress.parentElement.style.display = "block";
            DOM.deliveryAddress.setAttribute("required", "");
            DOM.deliveryRow.style.display = "flex";
        }
        updateTotals();
    });

    // Send Checkout WhatsApp message
    DOM.checkoutBtn.addEventListener("click", executeCheckout);
}

// 9. Side Drawer Operations
function openCart() {
    DOM.cartSidebar.classList.add("active");
    DOM.cartOverlay.classList.add("active");
    document.body.style.overflow = "hidden"; // Disable background scrolling
}

function closeCart() {
    DOM.cartSidebar.classList.remove("active");
    DOM.cartOverlay.classList.remove("active");
    document.body.style.overflow = ""; // Re-enable background scrolling
}

// 10. Cart Operations
window.addToCart = function(cakeId) {
    const cake = CAKES_DATA.find(c => c.id === cakeId);
    if (!cake) return;

    // Check if cake is already in cart with default 0.5kg size
    const existingIndex = cart.findIndex(item => item.id === cakeId && item.weight === "0.5");
    
    if (existingIndex > -1) {
        cart[existingIndex].quantity += 1;
    } else {
        cart.push({
            id: cake.id,
            name: cake.name,
            basePrice: cake.price,
            price: cake.price, // Active price scaled by weight
            quantity: 1,
            weight: "0.5", // Default to 0.5 Kg
            image: cake.image,
            customText: "" // Text written on cake
        });
    }

    saveCartToLocalStorage();
    renderCart();
    showToast(`Added ${cake.name} (0.5 Kg) to your selection!`);
    
    // Update Badge with bounce effect
    DOM.cartBadge.classList.add("bx-tada");
    setTimeout(() => DOM.cartBadge.classList.remove("bx-tada"), 1000);
};

window.removeCartItem = function(index) {
    const item = cart[index];
    cart.splice(index, 1);
    saveCartToLocalStorage();
    renderCart();
    showToast(`Removed ${item.name} from your selection.`);
};

window.adjustQty = function(index, delta) {
    cart[index].quantity += delta;
    if (cart[index].quantity <= 0) {
        window.removeCartItem(index);
    } else {
        saveCartToLocalStorage();
        renderCart();
    }
};

window.onWeightChange = function(index, selectElement) {
    const weight = selectElement.value;
    const item = cart[index];
    item.weight = weight;
    
    // Scale base price rounded nicely to nearest ₹5
    const scaler = WEIGHT_OPTIONS[weight].multiplier;
    item.price = Math.round((item.basePrice * scaler) / 5) * 5;
    
    saveCartToLocalStorage();
    renderCart();
};

window.onCustomTextChange = function(index, inputElement) {
    cart[index].customText = inputElement.value;
    saveCartToLocalStorage();
};

// 11. Render Side Cart List
function renderCart() {
    const emptyState = DOM.cartBody.querySelector(".cart-empty-state");
    
    // Clear previous items
    const existingItems = DOM.cartBody.querySelectorAll(".cart-item");
    existingItems.forEach(el => el.remove());

    if (cart.length === 0) {
        emptyState.style.display = "flex";
        DOM.cartFooter.style.display = "none";
        DOM.cartBadge.innerText = "0";
        return;
    }

    emptyState.style.display = "none";
    DOM.cartFooter.style.display = "block";
    
    // Calculate total quantity
    const totalQty = cart.reduce((acc, curr) => acc + curr.quantity, 0);
    DOM.cartBadge.innerText = totalQty;

    cart.forEach((item, index) => {
        const itemEl = document.createElement("div");
        itemEl.className = "cart-item";
        itemEl.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="cart-item-img">
            <div class="cart-item-details">
                <div class="cart-item-title">${item.name}</div>
                <div class="cart-item-desc">Premium Quality Handcrafted</div>
                
                <div class="cart-item-selectors">
                    <select class="cart-item-select" onchange="onWeightChange(${index}, this)">
                        <option value="0.5" ${item.weight === "0.5" ? "selected" : ""}>0.5 Kg (Base)</option>
                        <option value="1.0" ${item.weight === "1.0" ? "selected" : ""}>1.0 Kg</option>
                        <option value="2.0" ${item.weight === "2.0" ? "selected" : ""}>2.0 Kg</option>
                    </select>
                    
                    <div class="cart-qty-spinner">
                        <button class="cart-qty-btn" onclick="adjustQty(${index}, -1)"><i class='bx bx-minus'></i></button>
                        <span class="cart-qty-value">${item.quantity}</span>
                        <button class="cart-qty-btn" onclick="adjustQty(${index}, 1)"><i class='bx bx-plus'></i></button>
                    </div>
                </div>
                
                <input type="text" class="cart-item-input" placeholder="Message on cake (e.g. Happy Birthday Akhil)" value="${item.customText}" oninput="onCustomTextChange(${index}, this)">
                
                <div class="cart-item-controls">
                    <span class="cart-item-price">₹${item.price * item.quantity}</span>
                </div>
            </div>
            <button class="cart-item-remove" onclick="removeCartItem(${index})" aria-label="Remove item">
                <i class='bx bx-trash'></i>
            </button>
        `;
        DOM.cartBody.appendChild(itemEl);
    });

    updateTotals();
}

function updateTotals() {
    const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    DOM.cartSubtotal.innerText = `₹${subtotal}`;
    
    // Currently free delivery model
    DOM.cartGrandTotal.innerText = `₹${subtotal}`;
}

// 12. Local Storage Handlers
function saveCartToLocalStorage() {
    localStorage.setItem("bakeaholic_cart", JSON.stringify(cart));
}

function loadCartFromLocalStorage() {
    const storedCart = localStorage.getItem("bakeaholic_cart");
    if (storedCart) {
        try {
            cart = JSON.parse(storedCart);
            renderCart();
        } catch (e) {
            cart = [];
        }
    }
}

// 13. Toast Notification
function showToast(message) {
    DOM.toastMessage.innerText = message;
    DOM.toast.classList.add("active");
    
    setTimeout(() => {
        DOM.toast.classList.remove("active");
    }, 3500);
}

// 14. Checkout Redirection via WhatsApp API
function executeCheckout() {
    // Validate checkout form
    const name = DOM.customerName.value.trim();
    const dateTime = DOM.deliveryDateTime.value;
    const type = DOM.orderType.value;
    const address = DOM.deliveryAddress.value.trim();

    if (!name) {
        showToast("Please enter your name for the order.");
        DOM.customerName.focus();
        return;
    }

    if (!dateTime) {
        showToast("Please choose a delivery/pickup date and time.");
        DOM.deliveryDateTime.focus();
        return;
    }

    if (type === "delivery" && !address) {
        showToast("Please enter your delivery address.");
        DOM.deliveryAddress.focus();
        return;
    }

    // Format Date beautifully
    const formattedDate = new Date(dateTime).toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short'
    });

    // Construct highly-classy Receipt text
    let orderReceipt = `🍰 *NEW CAKE ORDER - BAKEAHOLIC* 🍰\n`;
    orderReceipt += `=================================\n\n`;
    orderReceipt += `👤 *Customer Name:* ${name}\n`;
    orderReceipt += `📅 *Date & Time:* ${formattedDate}\n`;
    orderReceipt += `🚗 *Order Type:* ${type === 'delivery' ? 'Home Delivery 🏠' : 'Self-Pickup 🏪'}\n`;
    
    if (type === 'delivery') {
        orderReceipt += `📍 *Delivery Address:* ${address}\n`;
    }
    
    orderReceipt += `\n=================================\n`;
    orderReceipt += `🛒 *ORDER SELECTION:*\n\n`;

    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        orderReceipt += `${index + 1}. *${item.name}*\n`;
        orderReceipt += `   ⚖️ Size: ${item.weight} Kg\n`;
        orderReceipt += `   🔢 Qty: ${item.quantity}x\n`;
        orderReceipt += `   💳 Price: ₹${item.price} (Subtotal: ₹${itemTotal})\n`;
        if (item.customText.trim()) {
            orderReceipt += `   ✍️ Message on Cake: "${item.customText.trim()}"\n`;
        }
        orderReceipt += `\n`;
    });

    const grandTotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    orderReceipt += `=================================\n`;
    orderReceipt += `💵 *GRAND TOTAL AMOUNT: ₹${grandTotal}*\n`;
    orderReceipt += `=================================\n\n`;
    orderReceipt += `Thank you for ordering from *Bakeaholic*! We will confirm your details, baking slots, and payment options via this chat. ✨`;

    // Target WhatsApp Number
    const targetWhatsAppNumber = "919400242124";
    const encodedReceipt = encodeURIComponent(orderReceipt);
    const whatsAppUrl = `https://wa.me/${targetWhatsAppNumber}?text=${encodedReceipt}`;

    // Clear cart upon successful checkout trigger
    cart = [];
    saveCartToLocalStorage();
    renderCart();
    closeCart();
    
    // Redirect User
    window.open(whatsAppUrl, '_blank');
}
