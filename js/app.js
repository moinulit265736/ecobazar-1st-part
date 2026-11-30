
// ========================================
// ECOBAZAR - MAIN JAVASCRIPT
// ========================================

document.addEventListener("DOMContentLoaded", function () {

    // ========================================
    // CATEGORY DROPDOWN
    // ========================================

    const categoryBtn = document.getElementById("categoryBtn");
    const categoryDropdown = document.getElementById("categoryDropdown");

    if (categoryBtn && categoryDropdown) {
        categoryBtn.addEventListener("click", function (event) {
            event.preventDefault();
            event.stopPropagation();
            categoryDropdown.classList.toggle("show");
        });

        document.addEventListener("click", function (event) {
            if (
                !categoryBtn.contains(event.target) &&
                !categoryDropdown.contains(event.target)
            ) {
                categoryDropdown.classList.remove("show");
            }
        });
    }


    // ========================================
    // CART ELEMENTS
    // ========================================

    const cartTrigger = document.getElementById("cartTrigger");
    const cartSidebar = document.getElementById("cartSidebar");
    const cartOverlay = document.getElementById("cartOverlay");
    const closeCartBtn = document.getElementById("closeCart");
    const continueShopping = document.getElementById("continueShopping");

    const cartCount = document.querySelector(".cart-count");
    const cartHeaderCount = document.querySelector(".cart-header h3 span");
    const cartHeaderPrice = document.querySelector(".cart-info a");
    const cartBody = document.querySelector(".cart-body");
    const cartSubtotal = document.querySelector(".cart-subtotal strong");

    let cartItems = [];

    function money(value) {
        return "$" + value.toFixed(2);
    }

    function getPrice(priceText) {
        return Number(String(priceText).replace(/[^0-9.]/g, "")) || 0;
    }

    function getCartQuantity() {
        return cartItems.reduce(function (total, item) {
            return total + item.quantity;
        }, 0);
    }

    function getCartTotal() {
        return cartItems.reduce(function (total, item) {
            return total + (item.unitPrice * item.quantity);
        }, 0);
    }


    // ========================================
    // PRODUCT ELEMENTS & POPUP
    // ========================================

    const productCards = document.querySelectorAll(".product-card");
    const featuredCards = document.querySelectorAll(".featured-card");

    const productModal = document.getElementById("productModal");
    const modalClose = document.getElementById("modalClose");
    const modalImage = document.getElementById("modalImage");
    const modalName = document.getElementById("modalName");
    const modalPrice = document.getElementById("modalPrice");
    const modalOldPrice = document.getElementById("modalOldPrice");

    const quantityMinus = document.getElementById("quantityMinus");
    const quantityPlus = document.getElementById("quantityPlus");
    const productQuantity = document.getElementById("productQuantity");

    const modalAddCart = document.getElementById("modalAddCart");
    const cartMessage = document.getElementById("cartMessage");

    let quantity = 1;
    let selectedProduct = null;


    // ========================================
    // BODY SCROLL LOCK
    // ========================================

    function syncBodyLock() {
        const cartIsOpen =
            cartSidebar && cartSidebar.classList.contains("active");

        const productModalIsOpen =
            productModal && productModal.classList.contains("active");

        document.body.style.overflow =
            (cartIsOpen || productModalIsOpen) ? "hidden" : "";
    }


    // ========================================
    // CART OPEN & CLOSE
    // ========================================

    function openCart() {
        if (!cartSidebar || !cartOverlay) return;

        cartSidebar.classList.add("active");
        cartOverlay.classList.add("active");

        syncBodyLock();
    }

    function hideCart() {
        if (!cartSidebar || !cartOverlay) return;

        cartSidebar.classList.remove("active");
        cartOverlay.classList.remove("active");

        syncBodyLock();
    }


    // ========================================
    // RENDER CART
    // ========================================

    function renderCart() {

        if (!cartBody) return;

        const totalQuantity = getCartQuantity();
        const totalPrice = getCartTotal();

        if (cartCount) {
            cartCount.textContent = totalQuantity;
        }

        if (cartHeaderCount) {
            cartHeaderCount.textContent = "(" + totalQuantity + ")";
        }

        if (cartHeaderPrice) {
            cartHeaderPrice.textContent = money(totalPrice);
        }

        if (cartSubtotal) {
            cartSubtotal.textContent = money(totalPrice);
        }

        cartBody.innerHTML = "";

        if (cartItems.length === 0) {

            cartBody.classList.remove("has-items");

            cartBody.innerHTML = `
                <div class="empty-cart">
                    <i class="fa-solid fa-bag-shopping"></i>
                    <h4>Your cart is empty</h4>
                    <p>Looks like you haven't added anything yet.</p>
                </div>
            `;

            return;
        }

        cartBody.classList.add("has-items");

        cartItems.forEach(function (item, index) {

            const cartItem = document.createElement("div");
            cartItem.className = "cart-item";

            cartItem.innerHTML = `
                <div class="cart-item-image">
                    <img src="${item.image}" alt="">
                </div>

                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <strong>${money(item.unitPrice)}</strong>

                    <div class="cart-item-controls">
                        <button type="button" class="cart-minus">−</button>
                        <span>${item.quantity}</span>
                        <button type="button" class="cart-plus">+</button>
                    </div>
                </div>

                <button type="button" class="cart-item-remove">
                    <i class="fa-solid fa-trash"></i>
                </button>
            `;

            // MINUS
            cartItem.querySelector(".cart-minus").addEventListener("click", function () {

                item.quantity -= 1;

                if (item.quantity <= 0) {
                    cartItems.splice(index, 1);
                }

                renderCart();
            });

            // PLUS
            cartItem.querySelector(".cart-plus").addEventListener("click", function () {

                item.quantity += 1;
                renderCart();

            });

            // REMOVE
            cartItem.querySelector(".cart-item-remove").addEventListener("click", function () {

                cartItems.splice(index, 1);
                renderCart();

            });

            cartBody.appendChild(cartItem);

        });

    }


    // ========================================
    // ADD PRODUCT TO CART
    // ========================================

    function addProductToCart(product, amount) {

        const existingItem = cartItems.find(function (item) {
            return item.name === product.name;
        });

        if (existingItem) {

            existingItem.quantity += amount;

        } else {

            cartItems.push({
                name: product.name,
                image: product.image,
                price: product.price,
                unitPrice: getPrice(product.price),
                quantity: amount
            });

        }

        renderCart();
    }


    // CART EVENTS

    if (cartTrigger) {
        cartTrigger.addEventListener("click", openCart);
    }

    if (closeCartBtn) {
        closeCartBtn.addEventListener("click", hideCart);
    }

    if (cartOverlay) {
        cartOverlay.addEventListener("click", hideCart);
    }

    if (continueShopping) {
        continueShopping.addEventListener("click", hideCart);
    }


    // ========================================
    // HERO SLIDER
    // ========================================

    const heroTrack = document.querySelector(".hero-track");
    const heroSlides = document.querySelectorAll(".hero-slide");
    const heroDots = document.querySelectorAll(".hero-dots button");

    const nextBtn = document.getElementById("nextBtn");
    const prevBtn = document.getElementById("prevBtn");

    if (heroTrack && heroSlides.length > 0) {

        let currentSlide = 0;
        let slideInterval;

        function showSlide(index) {

            currentSlide = (index + heroSlides.length) % heroSlides.length;

            heroTrack.style.transform =
                "translateX(-" + (currentSlide * 100) + "%)";

            heroDots.forEach(function (dot, dotIndex) {
                dot.classList.toggle("active", dotIndex === currentSlide);
            });

        }

        function startSlider() {

            clearInterval(slideInterval);

            slideInterval = setInterval(function () {
                showSlide(currentSlide + 1);
            }, 4000);

        }

        if (nextBtn) {
            nextBtn.addEventListener("click", function () {
                showSlide(currentSlide + 1);
                startSlider();
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener("click", function () {
                showSlide(currentSlide - 1);
                startSlider();
            });
        }

        heroDots.forEach(function (dot, index) {

            dot.addEventListener("click", function () {
                showSlide(index);
                startSlider();
            });

        });

        showSlide(0);
        startSlider();

    }


    // ========================================
    // READ PRODUCT FROM CARD
    // ========================================

    function readProductFromCard(card) {

        const image = card.querySelector(
            ".product-image img, .featured-image img"
        );

        const name = card.querySelector(
            ".product-info h4, .featured-info h4, .featured-info p"
        );

        const price = card.querySelector(".product-price strong");
        const oldPrice = card.querySelector(".product-price del");

        if (!image || !name || !price) return null;

        return {
            name: name.textContent.trim(),
            image: image.getAttribute("src"),
            price: price.textContent.trim(),
            oldPrice: oldPrice ? oldPrice.textContent.trim() : ""
        };

    }


    // ========================================
    // OPEN PRODUCT POPUP
    // ========================================

    function openProductPopup(card) {

        if (!productModal || !modalImage || !modalName || !modalPrice) {
            return;
        }

        selectedProduct = readProductFromCard(card);

        if (!selectedProduct) return;

        modalImage.src = selectedProduct.image;
        modalImage.alt = selectedProduct.name;

        modalName.textContent = selectedProduct.name;
        modalPrice.textContent = selectedProduct.price;

        if (modalOldPrice) {
            modalOldPrice.textContent = selectedProduct.oldPrice;
        }

        quantity = 1;

        if (productQuantity) {
            productQuantity.textContent = quantity;
        }

        if (cartMessage) {
            cartMessage.textContent = "";
        }

        productModal.classList.add("active");

        syncBodyLock();
    }


    // ========================================
    // CLOSE PRODUCT POPUP
    // ========================================

    function closeProductPopup() {

        if (!productModal) return;

        productModal.classList.remove("active");

        syncBodyLock();
    }


    // ========================================
    // NORMAL PRODUCT CARDS
    // ========================================

    if (productCards.length && productModal) {

        productCards.forEach(function (card) {

            card.addEventListener("click", function (event) {

                if (
                    event.target.closest(".cart-icon-btn") ||
                    event.target.closest(".product-actions")
                ) {
                    return;
                }

                openProductPopup(card);

            });


            // CART BUTTON

            const cartButton = card.querySelector(".cart-icon-btn");

            if (cartButton) {

                cartButton.addEventListener("click", function (event) {

                    event.stopPropagation();

                    const product = readProductFromCard(card);

                    if (!product) return;

                    addProductToCart(product, 1);

                    const oldContent = cartButton.innerHTML;

                    cartButton.innerHTML =
                        '<i class="fa-solid fa-check"></i>';

                    setTimeout(function () {
                        cartButton.innerHTML = oldContent;
                    }, 900);

                });

            }


            // WISHLIST AND QUICK VIEW

            const actionButtons =
                card.querySelectorAll(".product-actions button");


            // WISHLIST

            if (actionButtons[0]) {

                actionButtons[0].addEventListener("click", function (event) {

                    event.stopPropagation();

                    const heart = actionButtons[0].querySelector("i");

                    if (!heart) return;

                    heart.classList.toggle("fa-regular");
                    heart.classList.toggle("fa-solid");

                    actionButtons[0].classList.toggle("wishlisted");

                });

            }


            // QUICK VIEW

            if (actionButtons[1]) {

                actionButtons[1].addEventListener("click", function (event) {

                    event.stopPropagation();

                    openProductPopup(card);

                });

            }

        });

    }


    // ========================================
    // FEATURED PRODUCTS POPUP & ACTIONS
    // ========================================

    if (featuredCards.length && productModal) {

        featuredCards.forEach(function (card) {

            // FEATURED CART BUTTON

            const featuredCartButton =
                card.querySelector(".featured-cart");

            if (featuredCartButton) {

                featuredCartButton.addEventListener("click", function (event) {

                    event.preventDefault();
                    event.stopPropagation();

                    openProductPopup(card);

                });

            }


            // FEATURED WISHLIST

            const featuredWishlist = card.querySelector(
                ".featured-actions button:first-child"
            );

            if (featuredWishlist) {

                featuredWishlist.addEventListener("click", function (event) {

                    event.preventDefault();
                    event.stopPropagation();

                    const heart = featuredWishlist.querySelector("i");

                    if (!heart) return;

                    heart.classList.toggle("fa-regular");
                    heart.classList.toggle("fa-solid");

                    featuredWishlist.classList.toggle("wishlisted");

                });

            }


            // FEATURED QUICK VIEW

            const featuredQuickView = card.querySelector(
                ".featured-actions button:nth-child(2)"
            );

            if (featuredQuickView) {

                featuredQuickView.addEventListener("click", function (event) {

                    event.preventDefault();
                    event.stopPropagation();

                    openProductPopup(card);

                });

            }

        });

    }


    // ========================================
    // POPUP EVENTS
    // ========================================

    if (modalClose) {
        modalClose.addEventListener("click", closeProductPopup);
    }

    if (productModal) {

        productModal.addEventListener("click", function (event) {

            if (event.target === productModal) {
                closeProductPopup();
            }

        });

    }


    // ========================================
    // POPUP QUANTITY PLUS / MINUS
    // ========================================

    if (quantityPlus) {

        quantityPlus.addEventListener("click", function () {

            quantity += 1;

            if (productQuantity) {
                productQuantity.textContent = quantity;
            }

        });

    }

    if (quantityMinus) {

        quantityMinus.addEventListener("click", function () {

            if (quantity > 1) {
                quantity -= 1;
            }

            if (productQuantity) {
                productQuantity.textContent = quantity;
            }

        });

    }


    // ========================================
    // POPUP ADD TO CART
    // ========================================

    if (modalAddCart) {

        modalAddCart.addEventListener("click", function () {

            if (!selectedProduct) return;

            addProductToCart(selectedProduct, quantity);

            if (cartMessage) {

                cartMessage.textContent =
                    quantity + " × " +
                    selectedProduct.name +
                    " added to cart!";

            }

        });

    }


    // ========================================
    // PRODUCT CATEGORY FILTER + SEARCH
    // ========================================

    const productTabs = document.querySelectorAll(".product-tabs a");

    const productSearch = document.getElementById("productSearch");
    const productSearchBtn = document.getElementById("productSearchBtn");

    let activeCategory = "all";

    function filterProducts() {

        const searchTerm = productSearch
            ? productSearch.value.trim().toLowerCase()
            : "";

        productCards.forEach(function (card) {

            const category = card.getAttribute("data-category");

            const nameElement = card.querySelector(".product-info h4");

            const productName = nameElement
                ? nameElement.textContent.toLowerCase()
                : "";

            const categoryMatches =
                activeCategory === "all" ||
                category === activeCategory;

            const searchMatches =
                productName.includes(searchTerm);

            card.style.display =
                (categoryMatches && searchMatches) ? "" : "none";

        });

    }


    productTabs.forEach(function (tab) {

        tab.addEventListener("click", function (event) {

            event.preventDefault();

            productTabs.forEach(function (item) {
                item.classList.remove("active");
            });

            tab.classList.add("active");

            activeCategory =
                tab.getAttribute("data-category") || "all";

            filterProducts();

        });

    });


    if (productSearchBtn) {
        productSearchBtn.addEventListener("click", filterProducts);
    }

    if (productSearch) {

        productSearch.addEventListener("input", filterProducts);

        productSearch.addEventListener("keydown", function (event) {

            if (event.key === "Enter") {
                filterProducts();
            }

        });

    }


    // ========================================
    // ESC KEY - CLOSE OPEN PANELS
    // ========================================

    document.addEventListener("keydown", function (event) {

        if (event.key !== "Escape") return;

        if (productModal && productModal.classList.contains("active")) {

            closeProductPopup();

        } else {

            hideCart();

            if (categoryDropdown) {
                categoryDropdown.classList.remove("show");
            }

        }

    });


    // INITIAL CART VALUES

    renderCart();

    console.log("EcoBazar JavaScript loaded successfully.");

});


// ========================================
// SPECIAL PRODUCTS COUNTDOWN END
// ========================================


/* =========================================
   FEATURED PRODUCTS POPUP START
========================================= */


/* =========================================
   FEATURED PRODUCTS POPUP END
========================================= */




// =====================================
// PASSWORD SHOW / HIDE
// =====================================

function setupPasswordToggle(inputId, iconId) {
    const passwordInput = document.getElementById(inputId);
    const toggleIcon = document.getElementById(iconId);

    if (!passwordInput || !toggleIcon) return;

    toggleIcon.addEventListener("click", function () {

        if (passwordInput.type === "password") {
            passwordInput.type = "text";
            toggleIcon.classList.remove("fa-eye");
            toggleIcon.classList.add("fa-eye-slash");
        } else {
            passwordInput.type = "password";
            toggleIcon.classList.remove("fa-eye-slash");
            toggleIcon.classList.add("fa-eye");
        }

    });
}

// দুইটি Password Toggle
setupPasswordToggle("signupPassword", "toggleSignupPassword");
setupPasswordToggle("confirmPassword", "toggleConfirmPassword");


// =====================================
// SIGNUP FORM VALIDATION
// =====================================

const signupForm = document.querySelector(".signup-box form");

if (signupForm) {

    signupForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const fullName = document.querySelector('[name="fullname"]').value.trim();
        const email = document.querySelector('[name="email"]').value.trim();
        const password = document.getElementById("signupPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        if (!fullName || !email || !password || !confirmPassword) {
            alert("Please fill in all fields!");
            return;
        }

        if (password.length < 8) {
            alert("Password must be at least 8 characters!");
            return;
        }

        if (password !== confirmPassword) {
            alert("Password and Confirm Password do not match!");
            return;
        }

        if (!signupForm.querySelector('input[type="checkbox"]').checked) {
            alert("Please accept Terms & Conditions!");
            return;
        }

        alert("Signup form validated successfully!");

        signupForm.reset();

    });

}

