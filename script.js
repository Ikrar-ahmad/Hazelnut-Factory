
const menu = [
  { name: "Luxury Drinks", price: 399, img: "images/happy-holidays-2578446_1280.jpg", type: "drink" },
  { name: "Egg Breakfast Bowl", price: 299, img: "images/healthy-7213383_1280.jpg", type: "nonveg" },
  { name: "Seafood Pasta", price: 599, img: "images/mossel-dish-7724006_1280.jpg", type: "nonveg" },
  { name: "Fresh Oysters", price: 699, img: "images/oysters-4913526_1280.jpg", type: "nonveg" },
  { name: "Italian Pizza", price: 499, img: "images/pizza-5275191_1280.jpg", type: "veg" },
  { name: "Roasted Duck Plate", price: 749, img: "images/restaurant-1018213_1280.jpg", type: "nonveg" },
  { name: "Sushi Rolls", price: 599, img: "images/sushi-8113165_1280.jpg", type: "nonveg" },
  { name: "Healthy Vegan Bowl", price: 349, img: "images/vegan-4809593_1280.jpg", type: "veg" },
  { name: "Wine & Pizza Combo", price: 899, img: "images/wine-7046276_1280.jpg", type: "drink" }
];

let cart = [];
const menuContainer = document.getElementById("menu-container");

function displayMenu(list) {
  menuContainer.innerHTML = "";
  list.forEach((item, i) => {
    menuContainer.innerHTML += `
      <div class="card">
        <img src="${item.img}">
        <h3>${item.name}</h3>
        <p>₹${item.price}</p>
        <button onclick="addToCart(${i})">Add to Cart</button>
      </div>`;
  });
}
displayMenu(menu);

function filterMenu(type) {
  document.querySelectorAll(".f-btn").forEach(btn => btn.classList.remove("active"));
  event.target.classList.add("active");
  displayMenu(type === "all" ? menu : menu.filter(i => i.type === type));
}

function addToCart(i) {
  cart.push(menu[i]);
  document.getElementById("cart-count").innerText = cart.length;
  updateCart();
  showPopup();
}

function updateCart() {
  const cartItems = document.getElementById("cart-items");
  const totalPrice = document.getElementById("total-price");
  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach((item) => {
    total += item.price;
    cartItems.innerHTML += `<li>${item.name} – ₹${item.price}</li>`;
  });

  totalPrice.innerText = total;
}

function showPopup() {
  const popup = document.getElementById("popup");
  popup.classList.add("show");
  setTimeout(() => popup.classList.remove("show"), 1200);
}

document.getElementById("cart-btn").onclick = () =>
  document.getElementById("cart-panel").classList.toggle("active");

function checkout() {
  document.getElementById("checkout-page").style.display = "block";
  document.getElementById("cart-panel").classList.remove("active");
  document.getElementById("summary-list").innerHTML = "";
  let total = 0;
  let orderItems = [];

  cart.forEach(item => {
    total += item.price;
    orderItems.push(item.name);
    document.getElementById("summary-list").innerHTML += `<li>${item.name} – ₹${item.price}</li>`;
  });

  document.getElementById("summary-price").innerText = total;
  sessionStorage.setItem("finalAmount", total);
  localStorage.setItem("orderItems", JSON.stringify(orderItems));
  localStorage.setItem("orderPrice", total);
}

function backToMenu() {
  document.getElementById("checkout-page").style.display = "none";
}

function goToPayment() {
  window.location.href = "payment.html";
}

function sendWhatsapp() {
  const price = localStorage.getItem("orderPrice");
  const items = JSON.parse(localStorage.getItem("orderItems"));
  const msg = `Hello! I want to order:\n\n${items.join("\n")}\n\nTotal = ₹${price}`;
  window.open("https://wa.me/91XXXXXXXXXX?text=" + encodeURIComponent(msg));
}

document.getElementById("theme-toggle").onclick = () =>
  document.body.classList.toggle("dark");

window.onload = () =>
  setTimeout(() => document.getElementById("loader").style.display = "none", 1500);

// ⭐ LIVE COUNTER FEATURE
let counter = 0;
setInterval(() => {
  counter += Math.floor(Math.random() * 8) + 1;
  document.getElementById("live-counter").innerText = counter;
}, 1500);
// ⭐ Backend Order Save
function goToPayment() {
  let name = prompt("Enter Full Name");
  let phone = prompt("Enter Phone Number");
  let address = prompt("Enter Delivery Address");
  if (!name || !phone || !address) return alert("Please enter complete information!");

  const orderData = {
    name,
    phone,
    address,
    items: cart,
    total: cart.reduce((acc, item) => acc + item.price, 0)
  };

  fetch("http://localhost:5001/place-order",{
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(orderData)
  })
    .then(res => res.json())
    .then(() => {
      alert("Order Placed Successfully!");
      cart = [];
      location.reload();
    });
}
