/* =========================
CESTA
========================= */

const cart = [];

let total = 0;

function addToCart(product, price){

cart.push(product);

total += price;

/* CONTADOR */

document.getElementById(
"cart-count"
).innerText = cart.length;

/* TOTAL */

document.getElementById(
"total"
).innerText =
total.toLocaleString();

/* CREAR PRODUCTO */

const li =
document.createElement("li");

li.innerHTML =
"🛒 " +
product +
" - $" +
price.toLocaleString();

/* ESTILOS */

li.style.padding = "10px 0";

li.style.borderBottom =
"1px solid #ddd";

/* AGREGAR */

document
.getElementById("cart-items")
.appendChild(li);

}

/* =========================
ABRIR / CERRAR CESTA
========================= */

function toggleCart(){

const cartBox =
document.getElementById("cart");

if(
cartBox.style.display === "block"
){

cartBox.style.display = "none";

}else{

cartBox.style.display = "block";

}

}

/* =========================
BUSCADOR
========================= */

function searchProducts(){

const input =
document
.getElementById("search")
.value
.toLowerCase();

const cards =
document.querySelectorAll(".card");

cards.forEach(card => {

const title =
card
.querySelector("h3")
.innerText
.toLowerCase();

if(title.includes(input)){

card.style.display = "";

}else{

card.style.display = "none";

}

});

}

/* =========================
MODO OSCURO
========================= */

function toggleDarkMode(){

document.body.classList.toggle("dark");

}