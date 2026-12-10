
/* =========================================================
   FOCUS ON GOD APPAREL
   MAIN WEBSITE JAVASCRIPT ENGINE
   File: js/app.js

   Shared frontend functionality for the website.

   IMPORTANT:
   GitHub Pages is a static hosting platform.
   Cart and wishlist data are stored locally in the
   visitor's browser. Secure accounts, real payments,
   order processing, inventory and email delivery require
   backend integrations before production launch.
   ========================================================= */

(function () {
    "use strict";

    /* =====================================================
       1. CONFIGURATION
    ===================================================== */

    const CONFIG = {
        brand: "FOCUS ON GOD APPAREL",

        storage: {
            cart: "fog_cart",
            wishlist: "fog_wishlist",
            recentlyViewed: "fog_recently_viewed",
            searchHistory: "fog_search_history",
            cookieConsent: "fog_cookie_consent"
        },

        currency: "BWP",
        currencyLocale: "en-BW",

        animation: {
            revealThreshold: 0.12,
            revealRootMargin: "0px 0px -50px 0px"
        },

        cart: {
            maximumQuantity: 99
        },

        recentlyViewedLimit: 8,
        searchHistoryLimit: 8
    };

    /* =====================================================
       2. GENERAL UTILITIES
    ===================================================== */

    const Utils = {

        select(selector, parent = document) {
            return parent.querySelector(selector);
        },

        selectAll(selector, parent = document) {
            return Array.from(parent.querySelectorAll(selector));
        },

        createElement(tag, className = "", text = "") {
            const element = document.createElement(tag);

            if (className) {
                element.className = className;
            }

            if (text) {
                element.textContent = text;
            }

            return element;
        },

        getStorage(key, fallback = []) {
            try {
                const value = localStorage.getItem(key);

                return value ? JSON.parse(value) : fallback;
            } catch (error) {
                console.warn("FOG: Could not read local storage.", error);
                return fallback;
            }
        },

        setStorage(key, value) {
            try {
                localStorage.setItem(key, JSON.stringify(value));
                return true;
            } catch (error) {
                console.warn("FOG: Could not save local storage.", error);
                return false;
            }
        },

        removeStorage(key) {
            try {
                localStorage.removeItem(key);
                return true;
            } catch (error) {
                return false;
            }
        },

        escapeHTML(value) {
            return String(value ?? "").replace(/[&<>"']/g, character => {
                const entities = {
                    "&": "&amp;",
                    "<": "&lt;",
                    ">": "&gt;",
                    '"': "&quot;",
                    "'": "&#039;"
                };

                return entities[character];
            });
        },

        formatCurrency(amount, currency = CONFIG.currency) {
            const numericAmount = Number(amount);

            if (!Number.isFinite(numericAmount)) {
                return "—";
            }

            try {
                return new Intl.NumberFormat(CONFIG.currencyLocale, {
                    style: "currency",
                    currency,
                    minimumFractionDigits: 2
                }).format(numericAmount);
            } catch (error) {
                return `${currency} ${numericAmount.toFixed(2)}`;
            }
        },

        debounce(callback, delay = 300) {
            let timeout;

            return function (...args) {
                clearTimeout(timeout);

                timeout = setTimeout(() => {
                    callback.apply(this, args);
                }, delay);
            };
        },

        getAttribute(element, names, fallback = "") {
            for (const name of names) {
                const value = element.getAttribute(name);

                if (value !== null && value !== "") {
                    return value;
                }
            }

            return fallback;
        },

        dispatch(name, detail = {}) {
            document.dispatchEvent(
                new CustomEvent(`fog:${name}`, { detail })
            );
        },

        isValidEmail(email) {
            return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
                String(email).trim()
            );
        },

        getPageName() {
            return window.location.pathname.split("/").pop() || "home.html";
        }
    };

    /* =====================================================
       3. APPLICATION STATE
    ===================================================== */

    const State = {
        cart: Utils.getStorage(CONFIG.storage.cart, []),
        wishlist: Utils.getStorage(CONFIG.storage.wishlist, []),
        recentlyViewed: Utils.getStorage(
            CONFIG.storage.recentlyViewed,
            []
        ),

        searchHistory: Utils.getStorage(
            CONFIG.storage.searchHistory,
            []
        ),

        mobileMenuOpen: false,
        searchOpen: false,
        activeModal: null
    };

    function saveState() {
        Utils.setStorage(CONFIG.storage.cart, State.cart);
        Utils.setStorage(CONFIG.storage.wishlist, State.wishlist);
        Utils.setStorage(
            CONFIG.storage.recentlyViewed,
            State.recentlyViewed
        );
        Utils.setStorage(
            CONFIG.storage.searchHistory,
            State.searchHistory
        );
    }

    /* =====================================================
       4. PRODUCT DATA EXTRACTION
    ===================================================== */

    const Product = {

        getData(element) {
            const card = element.closest(
                "[data-product-card], .product-card, .product-item"
            ) || element;

            const image = Utils.select(
                "[data-product-image], .product-image img, img",
                card
            );

            const titleElement = Utils.select(
                "[data-product-name], .product-name, .product-title, h2, h3",
                card
            );

            const priceElement = Utils.select(
                "[data-product-price], .product-price, .price",
                card
            );

            const id = Utils.getAttribute(
                card,
                ["data-product-id", "data-id"],
                ""
            );

            const title = Utils.getAttribute(
                card,
                ["data-product-name", "data-name"],
                titleElement?.textContent?.trim() || "FOCUS ON GOD Product"
            );

            const rawPrice = Utils.getAttribute(
                card,
                ["data-product-price", "data-price"],
                priceElement?.getAttribute("data-price") ||
                priceElement?.textContent?.replace(/[^\d.]/g, "") ||
                "0"
            );

            const imageUrl = Utils.getAttribute(
                card,
                ["data-product-image", "data-image"],
                image?.getAttribute("src") || ""
            );

            const productUrl = Utils.getAttribute(
                card,
                ["data-product-url", "data-url"],
                card.querySelector("a[href]")?.getAttribute("href") || ""
            );

            const size = Utils.getAttribute(
                card,
                ["data-product-size", "data-size"],
                ""
            );

            const color = Utils.getAttribute(
                card,
                ["data-product-color", "data-color"],
                ""
            );

            const numericPrice = Number(
                String(rawPrice).replace(/,/g, "")
            );

            return {
                id: id || this.createId(title, size, color),
                title,
                price: Number.isFinite(numericPrice) ? numericPrice : 0,
                image: imageUrl,
                url: productUrl,
                size,
                color
            };
        },

        createId(title, size = "", color = "") {
            return [title, size, color]
                .join("-")
                .toLowerCase()
                .trim()
                .replace(/[^a-z0-9]+/g, "-")
                .replace(/^-|-$/g, "");
        },

        getProductFromButton(button) {
            const card = button.closest(
                "[data-product-card], .product-card, .product-item"
            );

            if (card) {
                return this.getData(card);
            }

            const productSection = button.closest(
                "[data-product-detail], .product-detail, .product-details"
            );

            if (productSection) {
                const product = this.getData(productSection);

                const selectedSize = productSection.querySelector(
                    "[data-selected-size], input[name='size']:checked, .size-option.active"
                );

                const selectedColor = productSection.querySelector(
                    "[data-selected-color], input[name='color']:checked, .color-option.active"
                );

                if (selectedSize) {
                    product.size =
                        selectedSize.value ||
                        selectedSize.getAttribute("data-size") ||
                        selectedSize.textContent.trim();
                }

                if (selectedColor) {
                    product.color =
                        selectedColor.value ||
                        selectedColor.getAttribute("data-color") ||
                        selectedColor.getAttribute("aria-label") ||
                        selectedColor.textContent.trim();
                }

                product.id = this.createId(
                    product.title,
                    product.size,
                    product.color
                );

                return product;
            }

            return null;
        }
    };

    /* =====================================================
       5. NOTIFICATION SYSTEM
    ===================================================== */

    const Notifications = {

        container: null,

        initialise() {
            this.container = Utils.select(
                "#toastContainer, [data-toast-container]"
            );

            if (!this.container) {
                this.container = Utils.createElement(
                    "div",
                    "fog-toast-container"
                );

                this.container.id = "toastContainer";

                this.container.setAttribute(
                    "aria-live",
                    "polite"
                );

                this.container.setAttribute(
                    "aria-atomic",
                    "true"
                );

                document.body.appendChild(this.container);
            }
        },

        show(message, type = "success", duration = 3500) {
            if (!this.container) {
                this.initialise();
            }

            const toast = Utils.createElement(
                "div",
                `fog-toast fog-toast-${type}`
            );

            const text = Utils.createElement(
                "span",
                "fog-toast-message",
                message
            );

            const close = Utils.createElement(
                "button",
                "fog-toast-close",
                "×"
            );

            close.type = "button";
            close.setAttribute("aria-label", "Dismiss notification");

            close.addEventListener("click", () => {
                toast.remove();
            });

            toast.append(text, close);
            this.container.appendChild(toast);

            requestAnimationFrame(() => {
                toast.classList.add("is-visible");
            });

            if (duration > 0) {
                setTimeout(() => {
                    toast.classList.add("is-hiding");

                    setTimeout(() => toast.remove(), 300);
                }, duration);
            }

            return toast;
        }
    };

    /* =====================================================
       6. CART SYSTEM
    ===================================================== */

    const Cart = {

        getItems() {
            return State.cart;
        },

        getCount() {
            return State.cart.reduce(
                (total, item) => total + Number(item.quantity || 0),
                0
            );
        },

        getSubtotal() {
            return State.cart.reduce(
                (total, item) =>
                    total + Number(item.price || 0) *
                    Number(item.quantity || 0),
                0
            );
        },

        add(product, quantity = 1) {
            if (!product || !product.id) {
                Notifications.show(
                    "This product could not be added.",
                    "error"
                );
                return false;
            }

            const amount = Math.max(
                1,
                Math.min(
                    CONFIG.cart.maximumQuantity,
                    Number(quantity) || 1
                )
            );

            const existing = State.cart.find(
                item =>
                    item.id === product.id &&
                    item.size === product.size &&
                    item.color === product.color
            );

            if (existing) {
                existing.quantity = Math.min(
                    CONFIG.cart.maximumQuantity,
                    existing.quantity + amount
                );
            } else {
                State.cart.push({
                    ...product,
                    quantity: amount,
                    addedAt: new Date().toISOString()
                });
            }

            saveState();
            this.updateInterface();

            Notifications.show(
                `${product.title} added to your bag.`
            );

            Utils.dispatch("cartUpdated", {
                cart: State.cart,
                count: this.getCount(),
                subtotal: this.getSubtotal()
            });

            return true;
        },

        remove(productId, size = "", color = "") {
            State.cart = State.cart.filter(item => {
                return !(
                    item.id === productId &&
                    item.size === size &&
                    item.color === color
                );
            });

            saveState();
            this.updateInterface();

            Notifications.show("Item removed from your bag.");

            Utils.dispatch("cartUpdated", {
                cart: State.cart,
                count: this.getCount(),
                subtotal: this.getSubtotal()
            });
        },

        updateQuantity(productId, quantity, size = "", color = "") {
            const item = State.cart.find(item => {
                return (
                    item.id === productId &&
                    item.size === size &&
                    item.color === color
                );
            });

            if (!item) return;

            const amount = Number(quantity);

            if (!Number.isFinite(amount) || amount <= 0) {
                this.remove(productId, size, color);
                return;
            }

            item.quantity = Math.min(
                CONFIG.cart.maximumQuantity,
                Math.floor(amount)
            );

            saveState();
            this.updateInterface();

            Utils.dispatch("cartUpdated", {
                cart: State.cart,
                count: this.getCount(),
                subtotal: this.getSubtotal()
            });
        },

        clear() {
            State.cart = [];

            saveState();
            this.updateInterface();

            Notifications.show("Your shopping bag is now empty.");
        },

        updateInterface() {
            const count = this.getCount();
            const subtotal = this.getSubtotal();

            Utils.selectAll(
                "[data-cart-count], .cart-count, #cartCount"
            ).forEach(element => {
                element.textContent = count;
                element.setAttribute("aria-label", `${count} items in bag`);
                element.hidden = count === 0;
            });

            Utils.selectAll(
                "[data-cart-subtotal], #cartSubtotal"
            ).forEach(element => {
                element.textContent = Utils.formatCurrency(subtotal);
            });

            Utils.selectAll(
                "[data-cart-total], #cartTotal"
            ).forEach(element => {
                element.textContent = Utils.formatCurrency(subtotal);
            });

            Utils.selectAll(
                "[data-cart-items-count]"
            ).forEach(element => {
                element.textContent = count;
            });

            Utils.selectAll("[data-cart-empty]").forEach(element => {
                element.hidden = count !== 0;
            });

            Utils.selectAll("[data-cart-has-items]").forEach(element => {
                element.hidden = count === 0;
            });

            this.renderCartItems();
        },

        renderCartItems() {
            const containers = Utils.selectAll(
                "[data-cart-items], #cartItems"
            );

            containers.forEach(container => {
                container.replaceChildren();

                if (State.cart.length === 0) {
                    const empty = Utils.createElement(
                        "p",
                        "cart-empty-message",
                        "Your shopping bag is empty."
                    );

                    container.appendChild(empty);
                    return;
                }

                State.cart.forEach(item => {
                    const row = Utils.createElement(
                        "article",
                        "fog-cart-item"
                    );

                    row.dataset.cartItem = item.id;

                    if (item.image) {
                        const image = document.createElement("img");

                        image.src = item.image;
                        image.alt = item.title;
                        image.loading = "lazy";

                        row.appendChild(image);
                    }

                    const details = Utils.createElement(
                        "div",
                        "fog-cart-item-details"
                    );

                    const title = Utils.createElement(
                        "h3",
                        "",
                        item.title
                    );

                    const price = Utils.createElement(
                        "p",
                        "",
                        Utils.formatCurrency(item.price)
                    );

                    details.append(title, price);

                    if (item.size) {
                        details.appendChild(
                            Utils.createElement(
                                "p",
                                "",
                                `Size: ${item.size}`
                            )
                        );
                    }

                    if (item.color) {
                        details.appendChild(
                            Utils.createElement(
                                "p",
                                "",
                                `Colour: ${item.color}`
                            )
                        );
                    }

                    const quantity = document.createElement("input");

                    quantity.type = "number";
                    quantity.min = "1";
                    quantity.max = String(
                        CONFIG.cart.maximumQuantity
                    );
                    quantity.value = item.quantity;
                    quantity.className = "cart-quantity-input";
                    quantity.setAttribute(
                        "aria-label",
                        `Quantity for ${item.title}`
                    );

                    quantity.addEventListener("change", () => {
                        this.updateQuantity(
                            item.id,
                            quantity.value,
                            item.size,
                            item.color
                        );
                    });

                    const remove = Utils.createElement(
                        "button",
                        "cart-remove-button",
                        "Remove"
                    );

                    remove.type = "button";

                    remove.addEventListener("click", () => {
                        this.remove(
                            item.id,
                            item.size,
                            item.color
                        );
                    });

                    details.append(quantity, remove);
                    row.appendChild(details);
                    container.appendChild(row);
                });
            });
        }
    };

    /* =====================================================
       7. WISHLIST SYSTEM
    ===================================================== */

    const Wishlist = {

        getItems() {
            return State.wishlist;
        },

        contains(productId) {
            return State.wishlist.some(
                item => item.id === productId
            );
        },

        toggle(product) {
            if (!product || !product.id) {
                Notifications.show(
                    "This product could not be saved.",
                    "error"
                );
                return;
            }

            if (this.contains(product.id)) {
                State.wishlist = State.wishlist.filter(
                    item => item.id !== product.id
                );

                Notifications.show(
                    "Removed from your wishlist."
                );
            } else {
                State.wishlist.push(product);

                Notifications.show(
                    "Added to your wishlist."
                );
            }

            saveState();
            this.updateInterface();

            Utils.dispatch("wishlistUpdated", {
                wishlist: State.wishlist
            });
        },

        remove(productId) {
            State.wishlist = State.wishlist.filter(
                item => item.id !== productId
            );

            saveState();
            this.updateInterface();
        },

        updateInterface() {
            Utils.selectAll(
                "[data-wishlist-count], #wishlistCount"
            ).forEach(element => {
                element.textContent = State.wishlist.length;
                element.hidden = State.wishlist.length === 0;
            });

            Utils.selectAll(
                "[data-wishlist-empty]"
            ).forEach(element => {
                element.hidden = State.wishlist.length !== 0;
            });

            this.updateButtons();
            this.renderItems();
        },

        updateButtons() {
            Utils.selectAll(
                "[data-add-to-wishlist], [data-wishlist-button]"
            ).forEach(button => {
                const product = Product.getProductFromButton(button);

                if (!product) return;

                const active = this.contains(product.id);

                button.classList.toggle("is-active", active);
                button.setAttribute(
                    "aria-pressed",
                    String(active)
                );

                button.setAttribute(
                    "aria-label",
                    active
                        ? "Remove from wishlist"
                        : "Add to wishlist"
                );
            });
        },

        renderItems() {
            const containers = Utils.selectAll(
                "[data-wishlist-items], #wishlistItems"
            );

            containers.forEach(container => {
                container.replaceChildren();

                if (!State.wishlist.length) {
                    container.appendChild(
                        Utils.createElement(
                            "p",
                            "wishlist-empty-message",
                            "Your wishlist is currently empty."
                        )
                    );

                    return;
                }

                State.wishlist.forEach(item => {
                    const card = Utils.createElement(
                        "article",
                        "fog-wishlist-item"
                    );

                    if (item.image) {
                        const image = document.createElement("img");

                        image.src = item.image;
                        image.alt = item.title;
                        image.loading = "lazy";

                        card.appendChild(image);
                    }

                    const title = Utils.createElement(
                        "h3",
                        "",
                        item.title
                    );

                    const price = Utils.createElement(
                        "p",
                        "",
                        Utils.formatCurrency(item.price)
                    );

                    const remove = Utils.createElement(
                        "button",
                        "wishlist-remove-button",
                        "Remove"
                    );

                    remove.type = "button";

                    remove.addEventListener("click", () => {
                        this.remove(item.id);
                    });

                    card.append(title, price, remove);

                    if (item.url) {
                        const link = Utils.createElement(
                            "a",
                            "wishlist-product-link",
                            "View Product"
                        );

                        link.href = item.url;
                        card.appendChild(link);
                    }

                    container.appendChild(card);
                });
            });
        }
    };

    /* =====================================================
       8. MOBILE NAVIGATION
    ===================================================== */

    const Navigation = {

        initialise() {
            const toggleButtons = Utils.selectAll(
                "[data-menu-toggle], #menuToggle, .mobile-menu-toggle"
            );

            const closeButtons = Utils.selectAll(
                "[data-menu-close], #menuClose"
            );

            toggleButtons.forEach(button => {
                button.addEventListener("click", () => {
                    this.toggle();
                });
            });

            closeButtons.forEach(button => {
                button.addEventListener("click", () => {
                    this.close();
                });
            });

            Utils.selectAll(
                "[data-mobile-navigation], #mobileNavigation, .mobile-navigation"
            ).forEach(menu => {
                menu.addEventListener("click", event => {
                    if (
                        event.target.closest("a") &&
                        !event.target.closest("[data-submenu-toggle]")
                    ) {
                        this.close();
                    }
                });
            });

            document.addEventListener("keydown", event => {
                if (event.key === "Escape") {
                    this.close();
                }
            });
        },

        toggle() {
            State.mobileMenuOpen
                ? this.close()
                : this.open();
        },

        open() {
            State.mobileMenuOpen = true;

            document.body.classList.add("mobile-menu-open");

            Utils.selectAll(
                "[data-mobile-navigation], #mobileNavigation, .mobile-navigation"
            ).forEach(menu => {
                menu.classList.add("is-open");
                menu.setAttribute("aria-hidden", "false");
            });

            Utils.selectAll(
                "[data-menu-toggle], #menuToggle, .mobile-menu-toggle"
            ).forEach(button => {
                button.setAttribute("aria-expanded", "true");
            });
        },

        close() {
            State.mobileMenuOpen = false;

            document.body.classList.remove("mobile-menu-open");

            Utils.selectAll(
                "[data-mobile-navigation], #mobileNavigation, .mobile-navigation"
            ).forEach(menu => {
                menu.classList.remove("is-open");
                menu.setAttribute("aria-hidden", "true");
            });

            Utils.selectAll(
                "[data-menu-toggle], #menuToggle, .mobile-menu-toggle"
            ).forEach(button => {
                button.setAttribute("aria-expanded", "false");
            });
        }
    };

    /* =====================================================
       9. SEARCH SYSTEM
    ===================================================== */

    const Search = {

        initialise() {
            Utils.selectAll(
                "[data-search-form], #searchForm"
            ).forEach(form => {
                form.addEventListener("submit", event => {
                    event.preventDefault();

                    const input = form.querySelector(
                        "input[type='search'], input[name='q'], input"
                    );

                    this.submit(input?.value || "");
                });
            });

            Utils.selectAll(
                "[data-search-toggle], #searchToggle"
            ).forEach(button => {
                button.addEventListener("click", () => {
                    this.toggle();
                });
            });

            Utils.selectAll(
                "[data-search-close], #searchClose"
            ).forEach(button => {
                button.addEventListener("click", () => {
                    this.close();
                });
            });

            Utils.selectAll(
                "[data-search-input]"
            ).forEach(input => {
                input.addEventListener(
                    "input",
                    Utils.debounce(() => {
                        this.filterVisibleProducts(input.value);
                    }, 250)
                );
            });
        },

        toggle() {
            State.searchOpen
                ? this.close()
                : this.open();
        },

        open() {
            State.searchOpen = true;

            document.body.classList.add("search-open");

            Utils.selectAll(
                "[data-search-panel], #searchPanel"
            ).forEach(panel => {
                panel.classList.add("is-open");
                panel.setAttribute("aria-hidden", "false");
            });

            const input = Utils.select(
                "[data-search-panel] input, #searchPanel input"
            );

            input?.focus();
        },

        close() {
            State.searchOpen = false;

            document.body.classList.remove("search-open");

            Utils.selectAll(
                "[data-search-panel], #searchPanel"
            ).forEach(panel => {
                panel.classList.remove("is-open");
                panel.setAttribute("aria-hidden", "true");
            });
        },

        submit(query) {
            const value = String(query).trim();

            if (!value) {
                Notifications.show(
                    "Enter something to search for.",
                    "error"
                );
                return;
            }

            State.searchHistory = [
                value,
                ...State.searchHistory.filter(
                    item => item.toLowerCase() !== value.toLowerCase()
                )
            ].slice(0, CONFIG.searchHistoryLimit);

            saveState();

            const destination = new URL(
                "shop.html",
                window.location.href
            );

            destination.searchParams.set("q", value);

            window.location.href = destination.href;
        },

        filterVisibleProducts(query) {
            const term = String(query).trim().toLowerCase();

            const products = Utils.selectAll(
                "[data-product-card], .product-card"
            );

            products.forEach(card => {
                const searchableText = (
                    card.textContent +
                    " " +
                    card.getAttribute("data-product-name")
                ).toLowerCase();

                card.hidden = Boolean(
                    term && !searchableText.includes(term)
                );
            });
        }
    };

    /* =====================================================
       10. SCROLL REVEAL ANIMATIONS
    ===================================================== */

    const Animations = {

        observer: null,

        initialise() {
            document.documentElement.classList.add("js-enabled");

            const revealElements = Utils.selectAll(
                ".reveal, .reveal-left, .reveal-right, .reveal-scale"
            );

            if (!revealElements.length) return;

            if (!("IntersectionObserver" in window)) {
                revealElements.forEach(element => {
                    element.classList.add("is-visible");
                });

                return;
            }

            this.observer = new IntersectionObserver(
                entries => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add("is-visible");

                            this.observer.unobserve(entry.target);
                        }
                    });
                },
                {
                    threshold: CONFIG.animation.revealThreshold,
                    rootMargin: CONFIG.animation.revealRootMargin
                }
            );

            revealElements.forEach(element => {
                this.observer.observe(element);
            });
        },

        observeNewElements(root = document) {
            if (!this.observer) return;

            Utils.selectAll(
                ".reveal, .reveal-left, .reveal-right, .reveal-scale",
                root
            ).forEach(element => {
                this.observer.observe(element);
            });
        }
    };

    /* =====================================================
       11. ACCORDIONS
    ===================================================== */

    const Accordions = {

        initialise() {
            Utils.selectAll(
                "[data-accordion-trigger], .accordion-trigger, .faq-question"
            ).forEach(button => {
                button.addEventListener("click", () => {
                    this.toggle(button);
                });
            });
        },

        toggle(button) {
            const item = button.closest(
                "[data-accordion-item], .accordion-item, .faq-item"
            );

            if (!item) return;

            const panel = item.querySelector(
                "[data-accordion-content], .accordion-content, .faq-answer"
            );

            const isOpen = item.classList.contains("is-open");

            item.classList.toggle("is-open", !isOpen);

            button.setAttribute(
                "aria-expanded",
                String(!isOpen)
            );

            if (panel) {
                panel.hidden = false;

                if (isOpen) {
                    panel.style.maxHeight = "0px";

                    setTimeout(() => {
                        panel.hidden = true;
                    }, 450);
                } else {
                    panel.style.maxHeight =
                        `${panel.scrollHeight}px`;
                }
            }
        }
    };

    /* =====================================================
       12. MODAL SYSTEM
    ===================================================== */

    const Modals = {

        initialise() {
            Utils.selectAll("[data-modal-open]").forEach(button => {
                button.addEventListener("click", () => {
                    this.open(button.dataset.modalOpen);
                });
            });

            Utils.selectAll("[data-modal-close]").forEach(button => {
                button.addEventListener("click", () => {
                    this.close();
                });
            });

            document.addEventListener("click", event => {
                const modal = event.target.closest(
                    "[data-modal], .modal"
                );

                if (
                    modal &&
                    event.target === modal &&
                    modal.dataset.closeOnBackdrop !== "false"
                ) {
                    this.close(modal.id);
                }
            });

            document.addEventListener("keydown", event => {
                if (event.key === "Escape") {
                    this.close();
                }
            });
        },

        open(id) {
            const modal = document.getElementById(id);

            if (!modal) return;

            State.activeModal = id;

            modal.hidden = false;
            modal.classList.add("is-open");
            modal.setAttribute("aria-hidden", "false");

            document.body.classList.add("modal-open");

            const focusable = modal.querySelector(
                "button, input, select, textarea, a[href]"
            );

            focusable?.focus();
        },

        close(id = State.activeModal) {
            if (!id) return;

            const modal = document.getElementById(id);

            if (!modal) return;

            modal.classList.remove("is-open");
            modal.setAttribute("aria-hidden", "true");

            modal.hidden = true;

            State.activeModal = null;

            if (!Utils.select(".modal.is-open, [data-modal].is-open")) {
                document.body.classList.remove("modal-open");
            }
        }
    };

    /* =====================================================
       13. PRODUCT QUANTITY CONTROLS
    ===================================================== */

    const Quantity = {

        initialise() {
            document.addEventListener("click", event => {
                const button = event.target.closest(
                    "[data-quantity-increase], [data-quantity-decrease]"
                );

                if (!button) return;

                const wrapper = button.closest(
                    "[data-quantity-control], .quantity-control"
                );

                const input = wrapper?.querySelector(
                    "input[type='number']"
                );

                if (!input) return;

                const current = Number(input.value) || 1;
                const min = Number(input.min) || 1;
                const max = Number(input.max) ||
                    CONFIG.cart.maximumQuantity;

                const next = button.hasAttribute(
                    "data-quantity-increase"
                )
                    ? current + 1
                    : current - 1;

                input.value = Math.max(
                    min,
                    Math.min(max, next)
                );

                input.dispatchEvent(
                    new Event("change", { bubbles: true })
                );
            });
        },

        getQuantity(element) {
            const wrapper = element.closest(
                "[data-product-detail], .product-detail, .product-details"
            );

            const input = wrapper?.querySelector(
                "[data-product-quantity], input[name='quantity'], input[type='number']"
            );

            const quantity = Number(input?.value || 1);

            return Math.max(
                1,
                Math.min(
                    CONFIG.cart.maximumQuantity,
                    Math.floor(quantity)
                )
            );
        }
    };

    /* =====================================================
       14. PRODUCT SELECTIONS
    ===================================================== */

    const ProductOptions = {

        initialise() {
            document.addEventListener("click", event => {
                const sizeButton = event.target.closest(
                    "[data-size-option], .size-option"
                );

                if (sizeButton) {
                    this.selectOption(sizeButton, "size");
                }

                const colorButton = event.target.closest(
                    "[data-color-option], .color-option"
                );

                if (colorButton) {
                    this.selectOption(colorButton, "color");
                }
            });

            Utils.selectAll(
                "input[name='size'], input[name='color']"
            ).forEach(input => {
                input.addEventListener("change", () => {
                    this.updateSelectedLabels(
                        input.closest("[data-product-detail], .product-detail, .product-details")
                    );
                });
            });
        },

        selectOption(button, type) {
            const group = button.closest(
                `[data-${type}-options], .${type}-options`
            ) || button.parentElement;

            Utils.selectAll(
                `[data-${type}-option], .${type}-option`,
                group
            ).forEach(option => {
                option.classList.remove("active");
                option.setAttribute("aria-pressed", "false");
            });

            button.classList.add("active");
            button.setAttribute("aria-pressed", "true");

            const selectedValue =
                button.dataset[type] ||
                button.textContent.trim();

            const detail = button.closest(
                "[data-product-detail], .product-detail, .product-details"
            );

            if (detail) {
                detail.dataset[`selected${type}`] = selectedValue;
            }

            Utils.dispatch("productOptionChanged", {
                type,
                value: selectedValue
            });
        },

        updateSelectedLabels(container) {
            if (!container) return;

            const size = container.querySelector(
                "input[name='size']:checked"
            );

            const color = container.querySelector(
                "input[name='color']:checked"
            );

            if (size) {
                container.dataset.selectedSize = size.value;
            }

            if (color) {
                container.dataset.selectedColor = color.value;
            }
        }
    };

    /* =====================================================
       15. RECENTLY VIEWED PRODUCTS
    ===================================================== */

    const RecentlyViewed = {

        add(product) {
            if (!product?.id) return;

            State.recentlyViewed = [
                product,
                ...State.recentlyViewed.filter(
                    item => item.id !== product.id
                )
            ].slice(0, CONFIG.recentlyViewedLimit);

            saveState();

            Utils.dispatch("recentlyViewedUpdated", {
                products: State.recentlyViewed
            });
        },

        initialise() {
            const detail = Utils.select(
                "[data-product-detail], .product-detail, .product-details"
            );

            if (detail) {
                this.add(Product.getData(detail));
            }
        }
    };

    /* =====================================================
       16. NEWSLETTER FORM
    ===================================================== */

    const Newsletter = {

        initialise() {
            Utils.selectAll(
                "[data-newsletter-form], #newsletterForm"
            ).forEach(form => {
                form.addEventListener("submit", event => {
                    event.preventDefault();

                    const emailInput = form.querySelector(
                        "input[type='email']"
                    );

                    const email = emailInput?.value.trim();

                    if (!email || !Utils.isValidEmail(email)) {
                        Notifications.show(
                            "Please enter a valid email address.",
                            "error"
                        );

                        emailInput?.focus();
                        return;
                    }

                    /*
                     * A backend or email marketing service must
                     * be connected before subscriber data can
                     * actually be collected.
                     */

                    Utils.dispatch("newsletterSubmissionRequested", {
                        email,
                        form
                    });

                    Notifications.show(
                        "The subscription service is not connected yet.",
                        "warning",
                        5000
                    );
                });
            });
        }
    };

    /* =====================================================
       17. COOKIE CONSENT
    ===================================================== */

    const CookieConsent = {

        initialise() {
            const banner = Utils.select(
                "[data-cookie-banner], #cookieBanner"
            );

            if (!banner) return;

            const saved = Utils.getStorage(
                CONFIG.storage.cookieConsent,
                null
            );

            if (saved) {
                banner.hidden = true;
                return;
            }

            banner.hidden = false;

            Utils.selectAll(
                "[data-cookie-accept], #cookieAccept"
            ).forEach(button => {
                button.addEventListener("click", () => {
                    this.save("accepted", banner);
                });
            });

            Utils.selectAll(
                "[data-cookie-reject], #cookieReject"
            ).forEach(button => {
                button.addEventListener("click", () => {
                    this.save("rejected", banner);
                });
            });
        },

        save(choice, banner) {
            Utils.setStorage(
                CONFIG.storage.cookieConsent,
                {
                    choice,
                    date: new Date().toISOString()
                }
            );

            banner.hidden = true;

            Utils.dispatch("cookieConsentUpdated", { choice });
        }
    };

    /* =====================================================
       18. PRODUCT FILTERING
    ===================================================== */

    const Filters = {

        initialise() {
            const forms = Utils.selectAll(
                "[data-product-filters], #productFilters"
            );

            forms.forEach(form => {
                form.addEventListener("change", () => {
                    this.apply(form);
                });
            });

            Utils.selectAll(
                "[data-clear-filters], #clearFilters"
            ).forEach(button => {
                button.addEventListener("click", () => {
                    this.clear();
                });
            });
        },

        apply(form = document) {
            const products = Utils.selectAll(
                "[data-product-card], .product-card"
            );

            const selectedCategory = Utils.select(
                "[name='category']:checked, [name='category']",
                form
            )?.value;

            const selectedSize = Utils.select(
                "[name='size']:checked",
                form
            )?.value;

            const selectedSort = Utils.select(
                "[name='sort']",
                form
            )?.value;

            const minPrice = Number(
                Utils.select("[name='min-price']", form)?.value || 0
            );

            const maxPriceValue = Utils.select(
                "[name='max-price']",
                form
            )?.value;

            const maxPrice = maxPriceValue === ""
                ? Infinity
                : Number(maxPriceValue);

            const visibleProducts = [];

            products.forEach(card => {
                const price = Number(
                    card.dataset.productPrice ||
                    card.dataset.price ||
                    0
                );

                const category =
                    card.dataset.category || "";

                const sizes = (
                    card.dataset.sizes || ""
                ).split(",").map(value => value.trim());

                const categoryMatches =
                    !selectedCategory ||
                    selectedCategory === "all" ||
                    category === selectedCategory;

                const sizeMatches =
                    !selectedSize ||
                    sizes.includes(selectedSize);

                const priceMatches =
                    price >= minPrice &&
                    price <= maxPrice;

                const visible =
                    categoryMatches &&
                    sizeMatches &&
                    priceMatches;

                card.hidden = !visible;

                if (visible) {
                    visibleProducts.push({ card, price });
                }
            });

            if (selectedSort) {
                visibleProducts.sort((a, b) => {
                    switch (selectedSort) {
                        case "price-low":
                            return a.price - b.price;

                        case "price-high":
                            return b.price - a.price;

                        case "name":
                            return a.card.textContent.localeCompare(
                                b.card.textContent
                            );

                        default:
                            return 0;
                    }
                });

                const grid = visibleProducts[0]?.card.parentElement;

                if (grid) {
                    visibleProducts.forEach(item => {
                        grid.appendChild(item.card);
                    });
                }
            }

            Utils.selectAll("[data-no-products]").forEach(element => {
                element.hidden = visibleProducts.length !== 0;
            });

            Utils.dispatch("filtersApplied", {
                visibleCount: visibleProducts.length
            });
        },

        clear() {
            Utils.selectAll(
                "[data-product-filters], #productFilters"
            ).forEach(form => {
                form.reset();
            });

            Utils.selectAll(
                "[data-product-card], .product-card"
            ).forEach(card => {
                card.hidden = false;
            });

            Utils.selectAll("[data-no-products]").forEach(element => {
                element.hidden = true;
            });
        }
    };

    /* =====================================================
       19. BACK TO TOP
    ===================================================== */

    const BackToTop = {

        initialise() {
            const buttons = Utils.selectAll(
                "[data-back-to-top], #backToTop"
            );

            if (!buttons.length) return;

            const update = () => {
                buttons.forEach(button => {
                    button.classList.toggle(
                        "is-visible",
                        window.scrollY > 450
                    );
                });
            };

            window.addEventListener(
                "scroll",
                Utils.debounce(update, 50),
                { passive: true }
            );

            buttons.forEach(button => {
                button.addEventListener("click", () => {
                    window.scrollTo({
                        top: 0,
                        behavior: "smooth"
                    });
                });
            });

            update();
        }
    };

    /* =====================================================
       20. SCROLL PROGRESS
    ===================================================== */

    const ScrollProgress = {

        initialise() {
            const bars = Utils.selectAll(
                "[data-scroll-progress], #scrollProgress"
            );

            if (!bars.length) return;

            const update = Utils.debounce(() => {
                const scrollable =
                    document.documentElement.scrollHeight -
                    window.innerHeight;

                const progress = scrollable > 0
                    ? window.scrollY / scrollable
                    : 0;

                bars.forEach(bar => {
                    bar.style.transform = `scaleX(${progress})`;
                });
            }, 20);

            window.addEventListener(
                "scroll",
                update,
                { passive: true }
            );

            window.addEventListener("resize", update);

            update();
        }
    };

    /* =====================================================
       21. GLOBAL CLICK HANDLERS
    ===================================================== */

    function initialiseGlobalActions() {
        document.addEventListener("click", event => {

            /* Add to cart */

            const addButton = event.target.closest(
                "[data-add-to-cart], .add-to-cart"
            );

            if (addButton) {
                event.preventDefault();

                const product = Product.getProductFromButton(
                    addButton
                );

                if (!product) {
                    Notifications.show(
                        "Product information is unavailable.",
                        "error"
                    );
                    return;
                }

                const quantity = Quantity.getQuantity(addButton);

                Cart.add(product, quantity);
                return;
            }

            /* Add to wishlist */

            const wishlistButton = event.target.closest(
                "[data-add-to-wishlist], [data-wishlist-button]"
            );

            if (wishlistButton) {
                event.preventDefault();

                const product = Product.getProductFromButton(
                    wishlistButton
                );

                if (product) {
                    Wishlist.toggle(product);
                }

                return;
            }

            /* Remove cart item */

            const removeButton = event.target.closest(
                "[data-remove-cart-item]"
            );

            if (removeButton) {
                event.preventDefault();

                Cart.remove(
                    removeButton.dataset.removeCartItem,
                    removeButton.dataset.size || "",
                    removeButton.dataset.color || ""
                );

                return;
            }

            /* Clear cart */

            const clearCartButton = event.target.closest(
                "[data-clear-cart]"
            );

            if (clearCartButton) {
                event.preventDefault();

                Cart.clear();
                return;
            }

            /* Add item from wishlist to cart */

            const wishlistAddButton = event.target.closest(
                "[data-wishlist-add-to-cart]"
            );

            if (wishlistAddButton) {
                event.preventDefault();

                const productId =
                    wishlistAddButton.dataset.wishlistAddToCart;

                const product = State.wishlist.find(
                    item => item.id === productId
                );

                if (product) {
                    Cart.add(product);
                }

                return;
            }

        });
    }

    /* =====================================================
       22. LANGUAGE EVENT CONNECTION
    ===================================================== */

    function initialiseLanguageEvents() {
        document.addEventListener(
            "fog:languageChanged",
            event => {
                Utils.dispatch("interfaceLanguageUpdated", {
                    language: event.detail.language
                });
            }
        );
    }

    /* =====================================================
       23. URL-BASED SHOP SEARCH
    ===================================================== */

    function initialiseShopSearch() {
        const page = Utils.getPageName();

        if (
            page !== "shop.html" &&
            page !== "collections.html"
        ) {
            return;
        }

        const params = new URLSearchParams(
            window.location.search
        );

        const query = params.get("q");

        if (!query) return;

        const input = Utils.select(
            "[data-search-input], #shopSearch"
        );

        if (input) {
            input.value = query;
            Search.filterVisibleProducts(query);
        }
    }

    /* =====================================================
       24. ACCESSIBILITY HELPERS
    ===================================================== */

    function initialiseAccessibility() {
        document.addEventListener("keydown", event => {
            if (event.key === "Escape") {
                Navigation.close();
                Search.close();
            }
        });

        Utils.selectAll("a[href='#']").forEach(link => {
            link.addEventListener("click", event => {
                event.preventDefault();
            });
        });

        Utils.selectAll("img:not([alt])").forEach(image => {
            image.setAttribute("alt", "");
        });
    }

    /* =====================================================
       25. INITIALISE ALL SHARED FUNCTIONALITY
    ===================================================== */

    function initialiseApp() {
        if (document.documentElement.dataset.fogInitialised === "true") {
            return;
        }

        document.documentElement.dataset.fogInitialised = "true";

        Notifications.initialise();

        Navigation.initialise();
        Search.initialise();

        Animations.initialise();
        Accordions.initialise();
        Modals.initialise();

        Quantity.initialise();
        ProductOptions.initialise();

        Newsletter.initialise();
        CookieConsent.initialise();

        Filters.initialise();

        BackToTop.initialise();
        ScrollProgress.initialise();

        RecentlyViewed.initialise();

        initialiseGlobalActions();
        initialiseLanguageEvents();
        initialiseShopSearch();
        initialiseAccessibility();

        Cart.updateInterface();
        Wishlist.updateInterface();

        Utils.dispatch("appReady", {
            page: Utils.getPageName(),
            cartCount: Cart.getCount(),
            wishlistCount: State.wishlist.length
        });

        console.info(
            `${CONFIG.brand}: frontend application initialised.`
        );
    }

    /* =====================================================
       26. PUBLIC APPLICATION API
    ===================================================== */

    window.FOG = {

        version: "1.0.0",

        config: CONFIG,

        state: State,

        utils: Utils,

        cart: {
            getItems: () => Cart.getItems(),
            getCount: () => Cart.getCount(),
            getSubtotal: () => Cart.getSubtotal(),
            add: (product, quantity) => Cart.add(product, quantity),
            remove: (id, size, color) => Cart.remove(id, size, color),
            updateQuantity: (id, quantity, size, color) =>
                Cart.updateQuantity(id, quantity, size, color),
            clear: () => Cart.clear()
        },

        wishlist: {
            getItems: () => Wishlist.getItems(),
            contains: id => Wishlist.contains(id),
            toggle: product => Wishlist.toggle(product),
            remove: id => Wishlist.remove(id)
        },

        notifications: {
            show: (message, type, duration) =>
                Notifications.show(message, type, duration)
        },

        navigation: {
            open: () => Navigation.open(),
            close: () => Navigation.close(),
            toggle: () => Navigation.toggle()
        },

        search: {
            open: () => Search.open(),
            close: () => Search.close(),
            submit: query => Search.submit(query)
        },

        modals: {
            open: id => Modals.open(id),
            close: id => Modals.close(id)
        },

        product: {
            getData: element => Product.getData(element)
        },

        recentlyViewed: {
            getItems: () => State.recentlyViewed,
            add: product => RecentlyViewed.add(product)
        },

        initialise: initialiseApp
    };

    /* =====================================================
       27. START APPLICATION
    ===================================================== */

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            initialiseApp,
            { once: true }
        );
    } else {
        initialiseApp();
    }

})();
