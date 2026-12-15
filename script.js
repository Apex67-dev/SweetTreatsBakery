// Reveal sections when visitors scroll
const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    revealElements.forEach((element) => {
        revealObserver.observe(element);
    });
} else {
    revealElements.forEach((element) => {
        element.classList.add("show");
    });
}

const productTabs = document.querySelectorAll(".product-tabs .tab");
const premiumProducts = document.querySelectorAll(".shop-card");

productTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
        const filter = tab.dataset.filter;

        productTabs.forEach((productTab) => {
            const isActive = productTab === tab;
            productTab.classList.toggle("active", isActive);
            productTab.setAttribute("aria-pressed", String(isActive));
        });

        premiumProducts.forEach((product) => {
            product.hidden = filter !== "all" && product.dataset.category !== filter;
        });
    });
});

const premiumBasket = document.querySelector("#premium-basket");

if (premiumBasket) {
    const basket = new Map();
    const basketItems = premiumBasket.querySelector("#premium-basket-items");
    const basketTotal = premiumBasket.querySelector("#premium-basket-total");
    const basketCount = premiumBasket.querySelector("#premium-basket-count");
    const basketEmpty = premiumBasket.querySelector("#premium-basket-empty");
    const orderActions = premiumBasket.querySelector("#premium-order-actions");
    const whatsappOrder = premiumBasket.querySelector("#premium-whatsapp-order");
    const emailOrder = premiumBasket.querySelector("#premium-email-order");
    const paymentDetailsButton = premiumBasket.querySelector("#premium-show-payment-details");
    const paymentDetails = premiumBasket.querySelector("#premium-payment-details");
    const whatsappNumber = "233531350605";
    const orderEmail = "oresenakanzasika058@gmail.com";

    const formatPremiumPrice = (amount) => `GHS ${amount.toFixed(2)}`;

    const renderPremiumBasket = () => {
        const items = Array.from(basket.values());
        const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
        const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

        basketItems.replaceChildren();
        items.forEach((item) => {
            const row = document.createElement("li");
            row.className = "premium-basket-item";

            const name = document.createElement("span");
            name.className = "premium-basket-item-name";
            name.textContent = `${item.name} × ${item.quantity}`;

            const price = document.createElement("strong");
            price.textContent = formatPremiumPrice(item.price * item.quantity);

            const removeButton = document.createElement("button");
            removeButton.type = "button";
            removeButton.dataset.removeProduct = item.name;
            removeButton.textContent = "Remove";

            row.append(name, price, removeButton);
            basketItems.append(row);
        });

        basketTotal.textContent = formatPremiumPrice(total);
        basketCount.textContent = `${itemCount} ${itemCount === 1 ? "item" : "items"}`;
        basketEmpty.hidden = items.length > 0;
        orderActions.hidden = items.length === 0;
        paymentDetails.hidden = true;
        paymentDetailsButton.setAttribute("aria-expanded", "false");

        const itemLines = items.map((item) =>
            `- ${item.quantity} x ${item.name}: ${formatPremiumPrice(item.price * item.quantity)}`
        );
        const message = [
            "Hello, I’d like to place this order:",
            ...itemLines,
            `Total: ${formatPremiumPrice(total)}`,
            "Please confirm availability and share the Mobile Money payment details."
        ].join("\n");
        const encodedMessage = encodeURIComponent(message);

        whatsappOrder.href = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
        emailOrder.href = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(orderEmail)}&su=${encodeURIComponent("Sweet Treats Bakery order")}&body=${encodedMessage}`;
    };

    document.querySelectorAll(".shop-card").forEach((card) => {
        const button = card.querySelector(".card-body button");
        const name = card.dataset.product;
        const price = Number(card.dataset.price);

        button.addEventListener("click", () => {
            const existing = basket.get(name);
            basket.set(name, {
                name,
                price,
                quantity: existing ? existing.quantity + 1 : 1
            });
            renderPremiumBasket();
        });
    });

    paymentDetailsButton.addEventListener("click", () => {
        paymentDetails.hidden = false;
        paymentDetailsButton.setAttribute("aria-expanded", "true");
    });

    basketItems.addEventListener("click", (event) => {
        if (!(event.target instanceof Element)) {
            return;
        }

        const removeButton = event.target.closest("[data-remove-product]");
        if (!removeButton) {
            return;
        }

        basket.delete(removeButton.dataset.removeProduct);
        renderPremiumBasket();
    });

    renderPremiumBasket();
}
