const products = [
    {id:1, name:"مهر ژلاتینی دسته‌دار", price:380000},
    {id:2, name:"مهر اتوماتیک جیبی", price:690000},
    {id:3, name:"مهر اتوماتیک مستطیلی", price:850000},
    {id:4, name:"مهر لوگودار", price:950000},
    {id:5, name:"مهر تاریخ‌زن", price:740000},
    {id:6, name:"مهر مخصوص فاکتور", price:520000},
    {id:7, name:"مهر فانتزی", price:430000},
    {id:8, name:"مهر برجسته سفارشی", price:1250000}
];

// مدیریت دارک مود و لایت مود
const themeBtn = document.getElementById("themeBtn");

if (localStorage.getItem("varnTheme") === "light") {
    document.body.classList.add("light");
}

function updateThemeButton() {
    if (!themeBtn) return;
    themeBtn.textContent =
        document.body.classList.contains("light") ? "🌙" : "☀️";
}

updateThemeButton();

if (themeBtn) {
    themeBtn.addEventListener("click", () => {
        document.body.classList.toggle("light");

        localStorage.setItem(
            "varnTheme",
            document.body.classList.contains("light") ? "light" : "dark"
        );

        updateThemeButton();
    });
}

// مدیریت سبد خرید
function getCart() {
    return JSON.parse(localStorage.getItem("varnCart") || "[]");
}

function saveCart(cart) {
    localStorage.setItem("varnCart", JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    const count = document.getElementById("cartCount");
    if (!count) return;

    const total = getCart().reduce((sum, item) => sum + item.quantity, 0);
    count.textContent = total;
}

function addToCart(id, name, price, details = {}) {
    const cart = getCart();

    cart.push({
        id,
        name,
        price,
        quantity: details.quantity || 1,
        customer: details.customer || "",
        description: details.description || "",
        image: details.image || ""
    });

    saveCart(cart);
    alert("محصول به سبد خرید اضافه شد.");
}

function showCart() {
    const container = document.getElementById("cartItems");
    if (!container) return;

    const cart = getCart();
    container.innerHTML = "";

    if (cart.length === 0) {
        container.innerHTML = "<p>سبد خرید شما خالی است.</p>";
    }

    let total = 0;

    cart.forEach((item, index) => {
        total += item.price * item.quantity;

        const div = document.createElement("div");
        div.className = "cart-item";

        const name = document.createElement("h3");
        name.textContent = item.name;

        const price = document.createElement("p");
        price.textContent =
            item.price.toLocaleString("fa-IR") + " تومان";

        const quantity = document.createElement("input");
        quantity.type = "number";
        quantity.min = "1";
        quantity.max = "20";
        quantity.value = item.quantity;

        quantity.addEventListener("change", () => {
            const newQuantity = Math.max(1, Math.min(20, Number(quantity.value) || 1));
            cart[index].quantity = newQuantity;
            saveCart(cart);
            showCart();
        });

        const remove = document.createElement("button");
        remove.textContent = "حذف";
        remove.addEventListener("click", () => {
            cart.splice(index, 1);
            saveCart(cart);
            showCart();
        });

        div.append(name, price, quantity, remove);
        container.appendChild(div);
    });

    const totalElement = document.getElementById("totalPrice");
    if (totalElement) {
        totalElement.textContent = total.toLocaleString("fa-IR") + " تومان";
    }
}

updateCartCount();
showCart();