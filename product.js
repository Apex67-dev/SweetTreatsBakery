const basket = new Map();
const basketItems = document.querySelector("#basket-items");
const basketTotal = document.querySelector("#basket-total");
const basketCount = document.querySelector("#basket-count");
const basketEmpty = document.querySelector("#basket-empty");
const orderActions = document.querySelector("#order-actions");
const whatsappOrder = document.querySelector("#whatsapp-order");
const emailOrder = document.querySelector("#email-order");
const paymentDetailsButton = document.querySelector("#show-payment-details");
const paymentDetails = document.querySelector("#payment-details");

const whatsappNumber = "233531350605";
const orderEmail = "oresenakanzasika058@gmail.com";

function formatPrice(amount) {
    return `GHS ${amount.toFixed(2)}`;
}

function updateOrderLinks() {
    const items = Array.from(basket.values());
    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const itemLines = items.map((item) =>
        `- ${item.quantity} x ${item.name}: ${formatPrice(item.price * item.quantity)}`
    );
    const message = [
        "Hello, I’d like to place this order:",
        ...itemLines,
        `Total: ${formatPrice(total)}`,
        "Please confirm availability and share the Mobile Money payment details."
    ].join("\n");

    basketItems.replaceChildren();
    items.forEach((item) => {
        const row = document.createElement("li");
        row.textContent = `${item.name} × ${item.quantity} — ${formatPrice(item.price * item.quantity)}`;
        basketItems.append(row);
    });

    basketTotal.textContent = formatPrice(total);
    basketCount.textContent = `${itemCount} ${itemCount === 1 ? "item" : "items"}`;
    basketEmpty.hidden = items.length > 0;
    orderActions.hidden = items.length === 0;
    paymentDetails.hidden = true;
    paymentDetailsButton.setAttribute("aria-expanded", "false");

    const encodedMessage = encodeURIComponent(message);
    whatsappOrder.href = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    emailOrder.href = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(orderEmail)}&su=${encodeURIComponent("Sweet Treats Bakery order")}&body=${encodedMessage}`;
}

paymentDetailsButton.addEventListener("click", () => {
    paymentDetails.hidden = false;
    paymentDetailsButton.setAttribute("aria-expanded", "true");
});

document.querySelectorAll(".product-card").forEach((card) => {
    const button = card.querySelector(".add-to-basket");
    const quantityInput = card.querySelector(".quantity-input");
    const name = card.dataset.product;
    const price = Number(card.dataset.price);

    button.addEventListener("click", () => {
        const quantity = Number(quantityInput.value);
        if (!Number.isSafeInteger(quantity) || quantity < 1) {
            quantityInput.setCustomValidity("Enter a whole number greater than zero.");
            quantityInput.reportValidity();
            return;
        }

        quantityInput.setCustomValidity("");
        const existing = basket.get(name);
        basket.set(name, {
            name,
            price,
            quantity: quantity + (existing ? existing.quantity : 0)
        });
        updateOrderLinks();
    });

    quantityInput.addEventListener("input", () => {
        quantityInput.setCustomValidity("");
    });
});
