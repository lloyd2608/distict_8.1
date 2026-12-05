window.Cart = (() => {
  let cart = JSON.parse(localStorage.getItem("d8-cart") || "[]");

  function save() {
    localStorage.setItem("d8-cart", JSON.stringify(cart));
  }

  function count() {
    return cart.reduce((sum, item) => sum + item.qty, 0);
  }

  function render() {
    document.querySelectorAll("[data-cart-count]").forEach(el => el.textContent = count());
    const list = document.querySelector(".cart-items");
    if (!list) return;
    if (!cart.length) {
      list.innerHTML = '<li class="cart-empty">Your bag is empty.</li>';
    } else {
      list.innerHTML = cart.map(item => `
        <li class="cart-item" data-id="${item.id}">
          <img class="cart-thumb" src="${item.image}" alt="">
          <div class="cart-info"><strong>${item.name}</strong><span>${item.brand} / Size 10</span>
            <div class="qty"><button data-dec="${item.id}" aria-label="Decrease quantity">−</button><b>${item.qty}</b><button data-inc="${item.id}" aria-label="Increase quantity">+</button></div>
          </div>
          <strong>GH₵${(item.price * item.qty).toFixed(2)}</strong>
        </li>`).join("");
    }
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const totalEl = document.querySelector(".cart-total strong");
    if (totalEl) totalEl.textContent = `GH₵${total.toFixed(2)}`;
  }

  function add(product) {
    const found = cart.find(item => item.id === product.id);
    if (found) found.qty++;
    else cart.push({ ...product, qty: 1 });
    save();
    render();
    open();
  }

  function open() {
    document.body.classList.add("cart-open");
    const cartEl = document.querySelector(".cart");
    if (cartEl) cartEl.setAttribute("aria-hidden", "false");
  }

  function close() {
    document.body.classList.remove("cart-open");
    const cartEl = document.querySelector(".cart");
    if (cartEl) cartEl.setAttribute("aria-hidden", "true");
  }

  document.addEventListener("click", event => {
    const inc = event.target.closest("[data-inc]");
    const dec = event.target.closest("[data-dec]");
    if (inc) {
      const item = cart.find(x => x.id === inc.dataset.inc);
      if (item) item.qty++;
    } else if (dec) {
      const item = cart.find(x => x.id === dec.dataset.dec);
      if (item) item.qty--;
      cart = cart.filter(x => x.qty > 0);
    } else if (event.target.closest("[data-cart-open]")) open();
    else if (event.target.closest("[data-cart-close]")) close();
    else return;
    save();
    render();
  });

  const checkout = document.querySelector("[data-checkout]");
  if (checkout) checkout.addEventListener("click", () => {
    alert(cart.length ? "Demo checkout — your bag is ready." : "Your bag is empty.");
  });

  render();
  return { add, open, close, render };
})();
