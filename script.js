const products = [
  { id: 1, name: "iPhone 15", category: "phones", price: 150 },
  { id: 2, name: "Samsung Galaxy S24", category: "phones", price: 120 },
  { id: 3, name: "AirPods Pro 2", category: "headphones", price: 60 },
  { id: 4, name: "Logitech G435", category: "headphones", price: 30 },
  { id: 5, name: "MacBook Air M4", category: "laptops", price: 250 },
  { id: 6, name: "ASUS ROG", category: "laptops", price: 210 }
];

let cart = [];
let currentCategory = "all";
let searchQuery = "";
let coins = 200;
let isPromoApplied = false;

const productsContainer = document.getElementById("productsContainer");
const cartList = document.getElementById("cartList");
const totalPriceEl = document.getElementById("totalPrice");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");
const clearCartBtn = document.getElementById("clearCartBtn");

const promoInput = document.getElementById("promoInput");
const promoBtn = document.getElementById("promoBtn");
const buyBtn = document.getElementById("buyBtn");
const cartMessageEl = document.getElementById("cartMessage");

const coinsBalanceEl = document.getElementById("coinsBalance");
const spinBtn = document.getElementById("spinBtn");
const gameResultEl = document.getElementById("gameResult");

function renderProducts() {
  productsContainer.innerHTML = "";

  const filtered = products.filter(item => {
    const matchesCategory = currentCategory === "all" || item.category === currentCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  filtered.forEach(product => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <h3>${product.name}</h3>
      <p>Цена: ${product.price} монет</p>
      <button onclick="addToCart(${product.id})">В корзину</button>
    `;
    productsContainer.appendChild(card);
  });
}

function addToCart(productId) {
  const product = products.find(item => item.id === productId);
  cart.push(product);
  cartMessageEl.textContent = "";
  renderCart();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  renderCart();
}

function renderCart() {
  cartList.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;
    const li = document.createElement("li");
    li.innerHTML = `
      ${item.name} — ${item.price} монет 
      <button onclick="removeFromCart(${index})">X</button>
    `;
    cartList.appendChild(li);
  });

  if (isPromoApplied) {
    total = Math.round(total * 0.8);
  }

  totalPriceEl.textContent = total;
}

promoBtn.addEventListener("click", () => {
  const code = promoInput.value.trim().toLowerCase();

  if (code === "123456789") {
    isPromoApplied = true;
    cartMessageEl.textContent = "Промокод применён! Скидка 20%.";
    renderCart();
  } else {
    cartMessageEl.textContent = "Неверный промокод.";
  }
});

buyBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    cartMessageEl.textContent = "Корзина пустая!";
    return;
  }

  const finalPrice = Number(totalPriceEl.textContent);

  if (coins >= finalPrice) {
    coins = coins - finalPrice;
    coinsBalanceEl.textContent = coins;
    cart = [];
    renderCart();
    cartMessageEl.textContent = "Успешная покупка!";
  } else {
    cartMessageEl.textContent = "Недостаточно монет! Иди покрути игру.";
  }
});

searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderProducts();
});

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    currentCategory = btn.dataset.category;
    renderProducts();
  });
});

clearCartBtn.addEventListener("click", () => {
  cart = [];
  cartMessageEl.textContent = "";
  renderCart();
});

spinBtn.addEventListener("click", () => {
  if (coins < 10) {
    gameResultEl.textContent = "Недостаточно монет!";
    return;
  }

  coins = coins - 10;

  if (Math.random() < 0.2) {
    coins = coins + 100;
    gameResultEl.textContent = "Победа! +100 монет!";
  } else {
    gameResultEl.textContent = "Не повезло, попробуй ещё.";
  }

  coinsBalanceEl.textContent = coins;
});

renderProducts();
