let cart = [];

function showMessage(id, text) {
  document.getElementById(id).textContent = text;

  setTimeout(function () {
    document.getElementById(id).textContent = text = "";
  }, 3000);
}

function addToCart(name, price) {
  let found = false;

  for (let i = 0; i < cart.length; i++) {
    if (cart[i].name === name) {
      cart[i].qty++;
      found = true;
    }
  }

  if (!found) {
    cart.push({ name: name, price: Number(price), qty: 1 });
  }

  renderCart();
  showMessage("msg-cart", "Toegevoegd 🛒");
}

function removeFromCart(index) {
  cart = cart.filter(function (_, i) {
    return i !== index;
  });

  renderCart();
  showMessage("msg-cart", "Verwijderd ");
}

function clearCart() {
  cart = [];
  renderCart();
  showMessage("msg-cart", "Winkelmand leeg ");
}

function renderCart() {
  let html = "";
  let netto = 0;

  for (let i = 0; i < cart.length; i++) {
    let item = cart[i];
    let totaal = item.price * item.qty;

    netto += totaal;

    html += `
      <li>
        ${item.name} (${item.qty}) - €${totaal.toFixed(2)}
        <button class="delete-btn" data-index="${i}">✕</button>
      </li>
    `;
  }

  let btw = netto * 0.21;
  let totaalPrijs = netto + btw;

  document.getElementById("cart").innerHTML = html;

  document.getElementById("total").innerHTML =
    "Netto: €" +
    netto.toFixed(2) +
    "<br>" +
    "BTW (21%): €" +
    btw.toFixed(2) +
    "<br>" +
    "<b>Totaal: €" +
    totaalPrijs.toFixed(2) +
    "</b>";

  document.querySelectorAll(".delete-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      let index = this.dataset.index;
      cart.splice(index, 1);
      renderCart();
      showMessage("msg-cart", "Verwijderd");
    });
  });
}

function checkout() {
  if (cart.length === 0) {
    alert("Je winkelmand is leeg 🛒");
  } else {
    alert("💳 Betaalpagina ");
  }
}

let wishlist = [];

function toggleWishlist(name, price) {
  let exists = false;

  for (let i = 0; i < wishlist.length; i++) {
    if (wishlist[i].name === name) {
      wishlist.splice(i, 1);
      exists = true;
      showMessage("msg-wishlist", "Verwijderd ");
    }
  }

  if (!exists) {
    wishlist.push({ name: name, price: Number(price) });
    showMessage("msg-wishlist", "Toegevoegd ");
  }

  renderWishlist();
}

function removeFromWishlist(index) {
  wishlist.splice(index, 1);
  renderWishlist();
  showMessage("msg-wishlist", "Verwijderd ");
}

function renderWishlist() {
  let html = "";
  let total = 0;

  for (let i = 0; i < wishlist.length; i++) {
    total += wishlist[i].price;

    html += `
      <li>
        ${wishlist[i].name} - €${wishlist[i].price}
        <button onclick="removeFromWishlist(${i})">✕</button>
      </li>
    `;
  }

  html += `<li><b>Totaal: €${total.toFixed(2)}</b></li>`;

  document.getElementById("wishlist").innerHTML = html;
}

function moveToCart() {
  for (let i = 0; i < wishlist.length; i++) {
    addToCart(wishlist[i].name, wishlist[i].price);
  }

  wishlist = [];
  renderWishlist();

  showMessage("msg-wishlist", "Alles naar winkelmand 🛒");
}

document.querySelectorAll(".add-cart").forEach(function (btn) {
  btn.addEventListener("click", function () {
    addToCart(btn.dataset.name, btn.dataset.price);
  });
});

document.querySelectorAll(".add-wishlist").forEach(function (btn) {
  btn.addEventListener("click", function () {
    toggleWishlist(btn.dataset.name, btn.dataset.price);
  });
});

document.getElementById("clear-cart").addEventListener("click", clearCart);
document.getElementById("checkout").addEventListener("click", checkout);
document.getElementById("move-to-cart").addEventListener("click", moveToCart);

renderCart();
renderWishlist();
