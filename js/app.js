
// ==============================
// PRODUCTS DATABASE
// ==============================

const products = [

    {
        id: 3,
        name: "Luxury Handbag",
        category: "Bags",
        price: 35000,
        image: "assets/images/products/bag1.jpg"
    },

    {
        id: 5,
        name: "Gold Necklace",
        category: "Jewelry",
        price: 25000,
        image: "assets/images/products/jewelry1.jpg"
    },

    {
        id: 7,
        name: "Luxury Wristwatch",
        category: "Watches",
        price: 28000,
        image: "assets/images/products/watch1.jpg"
    },

    {
        id: 11,
        name: "Luxury Perfume",
        category: "Perfumes",
        price: 18500,
        image: "assets/images/products/perfume1.jpg"
    }

];

// ==============================
// MOBILE MENU
// ==============================

const menuToggle = document.querySelector(".menu-toggle");
const navbar = document.querySelector(".navbar");

if (menuToggle && navbar) {

    menuToggle.addEventListener("click", () => {

        navbar.classList.toggle("active");

        const icon = menuToggle.querySelector("i");

        if (navbar.classList.contains("active")) {

            icon.classList.remove("fa-bars");
            icon.classList.add("fa-xmark");

        } else {

            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");

        }

    });

}

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("active");

        const icon = menuToggle.querySelector("i");

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    });

});

// ==============================
// PRODUCT FILTER + LIVE SEARCH
// ==============================

const filterButtons = document.querySelectorAll(".filter-buttons button");
const productCards = document.querySelectorAll(".product-card");
const searchInput = document.querySelector("#searchInput");
const noResults = document.querySelector("#noResults");

let currentFilter = "all";


// Filter Products
function filterProducts() {

    if (!searchInput) return;

    const searchText = searchInput.value.toLowerCase().trim();

    let visibleCount = 0;

    productCards.forEach(card => {

        const category = card.dataset.category.toLowerCase();
        const productName = card.dataset.name.toLowerCase();

        const matchesCategory =
            currentFilter === "all" ||
            category === currentFilter;

        const matchesSearch =
            productName.includes(searchText);

        if (matchesCategory && matchesSearch) {

            card.style.display = "block";
            visibleCount++;

        } else {

            card.style.display = "none";

        }

    });

    if (noResults) {
    noResults.style.display = visibleCount === 0
        ? "block"
        : "none";
}

}


// Only run this code if we're on the Shop page
if (searchInput && filterButtons.length > 0) {

    // Category Filter
    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            filterButtons.forEach(btn =>
                btn.classList.remove("active")
            );

            button.classList.add("active");

            currentFilter = button.dataset.filter;

            filterProducts();

        });

    });

    // Live Search
    searchInput.addEventListener("input", filterProducts);

    const savedKeyword = localStorage.getItem("searchKeyword");

if (savedKeyword && searchInput) {

    searchInput.value = savedKeyword;

    filterProducts();

    localStorage.removeItem("searchKeyword");

}

}

// ==============================
// TOAST
// ==============================

const toast =
    document.querySelector("#toast");

const toastMessage =
    document.querySelector("#toastMessage");

const toastIcon =
    document.querySelector("#toastIcon");

function showToast(message, icon="fa-check"){

    if(!toast) return;

    toastMessage.textContent = message;

    toastIcon.className =
        `fa-solid ${icon}`;

    toast.classList.add("show");

    setTimeout(()=>{

        toast.classList.remove("show");

    },2500);

}

// ==============================
// CART COUNT
// ==============================

function updateCartCount(){

const cartCounts =
    document.querySelectorAll(".cart-count");

if(cartCounts.length){

    const cart =
        JSON.parse(localStorage.getItem("cart")) || [];

    let total = 0;

    cart.forEach(product => {
        total += product.quantity;
    });

    cartCounts.forEach(badge => {
        badge.textContent = total;
    });

}
}

updateCartCount();

// ==============================
// WISHLIST
// ==============================

const wishlistButtons = document.querySelectorAll(".wishlist-btn");

wishlistButtons.forEach(button => {

    button.addEventListener("click", () => {

        const card = button.closest(".product-card");

        const product = {

            id: card.dataset.id,
            name: card.dataset.name,
            category: card.dataset.category,
            price: card.dataset.price,
            image: card.dataset.image

        };

        let wishlist =
            JSON.parse(localStorage.getItem("wishlist")) || [];

        const exists = wishlist.find(item => item.id === product.id);

        if (exists) {

            showToast(
    "Already in Wishlist",
    "fa-heart-circle-exclamation"
);
            return;

        }

        wishlist.push(product);

        localStorage.setItem(
            "wishlist",
            JSON.stringify(wishlist)
        );

        button.innerHTML =
            '<i class="fa-solid fa-heart"></i>';

        showToast(
            "Added to Wishlist",
            "fa-heart"
);

    });

});

// ==============================
// ADD TO CART
// ==============================

const cartButtons = document.querySelectorAll(".cart-btn");

cartButtons.forEach(button => {

    button.addEventListener("click", () => {

        const card = button.closest(".product-card");

        const product = {

            id: card.dataset.id,
            name: card.dataset.name,
            category: card.dataset.category,
            price: Number(card.dataset.price),
            image: card.dataset.image,
            quantity: 1

        };

        let cart =
            JSON.parse(localStorage.getItem("cart")) || [];

        const existingProduct =
            cart.find(item => item.id === product.id);

        if (existingProduct) {

            existingProduct.quantity++;

        } else {

            cart.push(product);

        }

        localStorage.setItem(
            "cart",
            JSON.stringify(cart)
        );

        updateCartCount();

showToast(
    "Added to Cart",
    "fa-cart-shopping"
);

    });

});

// ==============================
// LOAD CART PAGE
// ==============================

const cartItems = document.querySelector("#cartItems");
const emptyCart = document.querySelector("#emptyCart");
const cartSummary = document.querySelector("#cartSummary");
const subtotalElement = document.querySelector("#subtotal");
const totalElement = document.querySelector("#total");

let cart =
    JSON.parse(localStorage.getItem("cart")) || [];

function loadCart() {

    // Only run on cart.html
    if (!cartItems) return;

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        emptyCart.style.display = "block";
        cartItems.style.display = "none";
        cartSummary.style.display = "none";

        return;

    }

    emptyCart.style.display = "none";
    cartItems.style.display = "flex";
    cartSummary.style.display = "block";

    let subtotal = 0;

    cart.forEach(product => {

        subtotal += product.price * product.quantity;

        cartItems.innerHTML += `

        <div class="cart-card">

            <img src="${product.image}" alt="${product.name}">

            <div class="cart-info">

                <p class="cart-category">
                    ${product.category}
                </p>

                <h3>${product.name}</h3>

                <div class="cart-price">
                    ₦${product.price.toLocaleString()}
                </div>

<div class="quantity-wrapper">

    <label>Qty:</label>

    <input
        type="number"
        class="quantity-input"
        min="1"
        value="${product.quantity}"
        onchange="updateQuantity(${product.id}, this.value)"
    >

</div>
                <button
                    class="remove-cart"
                    onclick="removeCart('${product.id}')">

                    Remove

                </button>

            </div>

        </div>

        `;

    });

    const delivery = 5000;

    subtotalElement.textContent =
        "₦" + subtotal.toLocaleString();

    totalElement.textContent =
        "₦" + (subtotal + delivery).toLocaleString();

}

loadCart();

function updateQuantity(id, quantity) {

    quantity = parseInt(quantity);

    if (isNaN(quantity) || quantity < 1) {
        quantity = 1;
    }

    const product = cart.find(item => item.id == id);

    if (product) {
        product.quantity = quantity;
    }

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    updateCartCount();

    loadCart();

}

// ==============================
// REMOVE PRODUCT
// ==============================

function removeCart(id){

    cart = cart.filter(product => product.id != id);

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    updateCartCount();

    loadCart();

}

// ==============================
// CHECKOUT
// ==============================

const checkoutItems = document.querySelector("#checkoutItems");
const checkoutSubtotal = document.querySelector("#checkoutSubtotal");
const checkoutDelivery = document.querySelector("#checkoutDelivery");
const checkoutTotal = document.querySelector("#checkoutTotal");

const deliveryOptions =
    document.querySelectorAll('input[name="delivery"]');

if (checkoutItems) {

    const cart =
        JSON.parse(localStorage.getItem("cart")) || [];

    let subtotal = 0;

    checkoutItems.innerHTML = "";

    cart.forEach(product => {

        subtotal += product.price * product.quantity;

        checkoutItems.innerHTML += `
            <div class="checkout-item">
                <div>
                    <h4>${product.name}</h4>
                    <p>
                        ₦${product.price.toLocaleString()} × ${product.quantity}
                    </p>
                </div>

                <strong>
                    ₦${(product.price * product.quantity).toLocaleString()}
                </strong>
            </div>
        `;

    });

    checkoutSubtotal.textContent =
        "₦" + subtotal.toLocaleString();

    let deliveryFee = 2000;

    checkoutDelivery.textContent =
        "₦" + deliveryFee.toLocaleString();

    checkoutTotal.textContent =
        "₦" + (subtotal + deliveryFee).toLocaleString();

    deliveryOptions.forEach(option => {

        option.addEventListener("change", () => {

            deliveryFee = Number(option.value);

            checkoutDelivery.textContent =
                "₦" + deliveryFee.toLocaleString();

            checkoutTotal.textContent =
                "₦" + (subtotal + deliveryFee).toLocaleString();

        });

    });

}

const checkoutBtn = document.querySelector("#checkoutBtn");

if (checkoutBtn) {

    checkoutBtn.addEventListener("click", () => {

        window.location.href = "checkout.html";

    });

}

// ==============================
// PLACE ORDER
// ==============================

const placeOrderBtn = document.querySelector("#placeOrderBtn");

if (placeOrderBtn) {

    placeOrderBtn.addEventListener("click", () => {

        const requiredFields = [

            "firstName",
            "lastName",
            "email",
            "phone",
            "country",
            "state",
            "city",
            "street",
            "zip"

        ];

        let valid = true;

        requiredFields.forEach(id => {

            const input = document.getElementById(id);

            if (!input.value.trim()) {

                input.style.borderColor = "red";

                valid = false;

            } else {

                input.style.borderColor = "";

            }

        });

        if (!valid) {

showToast(
    "Please complete all required fields",
    "fa-circle-exclamation"
);

            return;

        }

        // Generate Order Number
        const orderNumber =
            "VLM-" +
            Math.random().toString(36).substring(2,10).toUpperCase();

        localStorage.setItem(
            "orderNumber",
            orderNumber
        );

        // Clear Cart
        localStorage.removeItem("cart");

        updateCartCount();

        // Redirect
        window.location.href = "success.html";

    });

}

// ==============================
// SUCCESS PAGE
// ==============================

const orderNumber = document.querySelector("#orderNumber");

if (orderNumber) {

    orderNumber.textContent =
        localStorage.getItem("orderNumber") ||
        "VLM-UNKNOWN";

}

// ==============================
// SEARCH OVERLAY
// ==============================

const searchOverlay =
    document.querySelector("#searchOverlay");

const openSearch =
    document.querySelector("#openSearch");

const openSearchMobile =
    document.querySelector("#openSearchMobile");

const closeSearch =
    document.querySelector("#closeSearch");

const overlaySearchInput =
    document.querySelector("#overlaySearchInput");


// Open Search

function showSearchOverlay(e){

    if(e) e.preventDefault();

    if(!searchOverlay) return;

    searchOverlay.classList.add("active");

    resultsSection.style.display = "none";
overlayResults.innerHTML = "";
overlayInput.value = "";

    document.body.style.overflow = "hidden";

    setTimeout(() => {

        overlaySearchInput.focus();

    }, 250);

}

if(openSearch){

    openSearch.addEventListener(
        "click",
        showSearchOverlay
    );

}

if(openSearchMobile){

    openSearchMobile.addEventListener(
        "click",
        showSearchOverlay
    );

}


// Close Search

function hideSearchOverlay(){

    if(!searchOverlay) return;

    searchOverlay.classList.remove("active");

    resultsSection.style.display = "none";

    overlayResults.innerHTML = "";

    overlayInput.value = "";

    document.body.style.overflow = "";

}

if(closeSearch){

    closeSearch.addEventListener(
        "click",
        hideSearchOverlay
    );

}


// Close when clicking outside

if(searchOverlay){

    searchOverlay.addEventListener("click", (e)=>{

        if(e.target === searchOverlay){

            hideSearchOverlay();

        }

    });

}


// ESC key

document.addEventListener("keydown",(e)=>{

    if(e.key === "Escape"){

        hideSearchOverlay();

    }

});

// ==============================
// LIVE SEARCH
// ==============================

const overlayInput =
    document.querySelector("#overlaySearchInput");

const overlayResults =
    document.querySelector("#liveSearchResults");
const resultsSection =
    document.querySelector("#resultsSection");
const overlayNoResults =
    document.querySelector("#noSearchResults");


if(overlayInput){

    overlayInput.addEventListener("input", () => {

        const keyword =
            overlayInput.value
            .toLowerCase()
            .trim();

        overlayResults.innerHTML = "";

if(keyword === ""){

    resultsSection.style.display = "none";

    overlayResults.innerHTML = "";

    return;

}

resultsSection.style.display = "block";

        const filteredProducts =
            products.filter(product =>

                product.name
                .toLowerCase()
                .includes(keyword)

                ||

                product.category
                .toLowerCase()
                .includes(keyword)

            );

        if(filteredProducts.length === 0){

            overlayResults.innerHTML = `

            <div class="empty-search">

                <i class="fa-solid fa-magnifying-glass"></i>

                <h3>No Products Found</h3>

            </div>

            `;

            return;

        }

filteredProducts.forEach(product => {

    overlayResults.innerHTML += `
    <div
        class="product-card search-result"
        data-search="${product.name}">

        <div class="product-image">
            <img src="${product.image}" alt="${product.name}">
        </div>

        <div class="product-info">

            <p class="category">${product.category}</p>

            <h3>${product.name}</h3>

            <div class="price-row">
                <span class="price">
                    ₦${product.price.toLocaleString()}
                </span>
            </div>

        </div>

    </div>
    `;

});

document.querySelectorAll(".search-result").forEach(card => {

    card.addEventListener("click", () => {

        localStorage.setItem(
            "searchKeyword",
            card.dataset.search
        );

        window.location.href = "shop.html";

    });

});

overlayResults.innerHTML += `
<div
    class="product-card search-result"
    data-search="${product.name}">

    <div class="product-image">
        <img src="${product.image}" alt="${product.name}">
    </div>

    <div class="product-info">

        <p class="category">${product.category}</p>

        <h3>${product.name}</h3>

        <div class="price-row">
            <span class="price">
                ₦${product.price.toLocaleString()}
            </span>
        </div>

    </div>

</div>
`;
        });

}

// ==============================
// POPULAR SEARCHES
// ==============================

const popularTags =
    document.querySelectorAll(".popular-tags button");

popularTags.forEach(tag => {

    tag.addEventListener("click", () => {

        localStorage.setItem(
            "searchKeyword",
            tag.dataset.search
        );

        window.location.href = "shop.html";

    });

});

// ==============================
// SCROLL REVEAL
// ==============================

const revealElements =
    document.querySelectorAll(".reveal");

function revealOnScroll(){

    revealElements.forEach(element =>{

        const windowHeight =
            window.innerHeight;

        const revealTop =
            element.getBoundingClientRect().top;

        const revealPoint = 120;

        if(revealTop < windowHeight - revealPoint){

            element.classList.add("active");

            // Animate cards one after another
            const cards = element.querySelectorAll(
                ".product-card, .category-card, .why-card, .contact-card"
            );

            cards.forEach((card,index)=>{

                card.style.transitionDelay =
                    `${index * 0.12}s`;

                card.classList.add("active");

            });

        }

    });

}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();