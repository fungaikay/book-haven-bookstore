document.addEventListener("DOMContentLoaded", function () {

    /* =======================
       SUBSCRIBE FEATURE
    ======================= */
    const subscribeBtn = document.getElementById("subscribeBtn");
    if (subscribeBtn) {
        subscribeBtn.addEventListener("click", function () {
            const emailInput = document.getElementById("subscribeEmail");

            if (!emailInput.value) {
                alert("Please enter your email address.");
                return;
            }

            localStorage.setItem("subscribedEmail", emailInput.value);
            alert("Thank you for subscribing!");
            emailInput.value = "";
        });
    }

    /* =======================
       CONTACT / CUSTOM ORDER FORM
    ======================= */
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = document.getElementById("name")?.value || "";
            const email = document.getElementById("email")?.value || "";
            const message = document.getElementById("message")?.value || "";

            const customOrder = {
                name,
                email,
                message,
                date: new Date().toLocaleString()
            };

            const orders = JSON.parse(localStorage.getItem("customOrders")) || [];
            orders.push(customOrder);
            localStorage.setItem("customOrders", JSON.stringify(orders));

            alert("Thank you! Your custom order/message has been saved.");
            contactForm.reset();
        });
    }

    /* =======================
       ADD TO CART (SESSION STORAGE)
    ======================= */
    const addToCartButtons = document.querySelectorAll(".add-to-cart");

    addToCartButtons.forEach(button => {
        button.addEventListener("click", function () {
            const item = this.dataset.item;

            let cart = JSON.parse(sessionStorage.getItem("cart")) || [];
            cart.push(item);
            sessionStorage.setItem("cart", JSON.stringify(cart));

            alert(item + " added to cart.");
        });
    });

    /* =======================
       VIEW CART
    ======================= */
    const viewCartBtn = document.getElementById("viewCart");
    if (viewCartBtn) {
        viewCartBtn.addEventListener("click", function () {
            const cartDisplay = document.getElementById("cartDisplay");
            const cart = JSON.parse(sessionStorage.getItem("cart")) || [];

            if (cart.length === 0) {
                cartDisplay.innerHTML = "<p>Your cart is empty.</p>";
                return;
            }

            let output = "<h3>Your Cart</h3><ul>";
            cart.forEach(item => {
                output += `<li>${item}</li>`;
            });
            output += "</ul>";

            cartDisplay.innerHTML = output;
        });
    }

    /* =======================
       CLEAR CART
    ======================= */
    const clearCartBtn = document.getElementById("clearCart");
    if (clearCartBtn) {
        clearCartBtn.addEventListener("click", function () {
            sessionStorage.removeItem("cart");
            document.getElementById("cartDisplay").innerHTML = "";
            alert("Cart cleared.");
        });
    }

    /* =======================
       PROCESS ORDER
    ======================= */
    const processOrderBtn = document.getElementById("processOrder");
    if (processOrderBtn) {
        processOrderBtn.addEventListener("click", function () {
            sessionStorage.removeItem("cart");
            document.getElementById("cartDisplay").innerHTML = "";
            alert("Order processed successfully!");
        });
    }

});
