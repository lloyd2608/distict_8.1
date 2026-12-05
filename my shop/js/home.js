function productCard(product, index) {
  return `<article class="card" style="animation-delay:${index * 60}ms">
    <div class="card-media"><img src="${product.image}" alt="${product.name} sneaker">${product.badge ? `<span class="card-badge">${product.badge}</span>` : ""}<button class="heart" aria-label="Save ${product.name}">♡</button></div>
    <div class="card-body"><div class="card-meta"><span>${product.brand}</span><span>${product.gender} / ${product.category}</span></div><h3>${product.name}</h3><div class="card-foot"><strong class="price">GH₵${product.price}</strong><button class="add-button" data-add="${product.id}" aria-label="Add ${product.name} to bag">+</button></div></div>
  </article>`;
}

document.querySelector("#featured-grid").innerHTML =
  window.SNEAKERS.slice(0, 4).map(productCard).join("");

document.addEventListener("click", event => {
  const addButton = event.target.closest("[data-add]");
  if (addButton) {
    const product = window.SNEAKERS.find(item => item.id === addButton.dataset.add);
    if (product) window.Cart.add(product);
  }
  if (event.target.closest("[data-search-open]")) {
    document.querySelector(".search-panel").classList.add("open");
    document.querySelector(".search-panel").setAttribute("aria-hidden", "false");
    document.querySelector("#global-search").focus();
  }
  if (event.target.closest("[data-search-close]")) {
    document.querySelector(".search-panel").classList.remove("open");
    document.querySelector(".search-panel").setAttribute("aria-hidden", "true");
  }
  const menu = event.target.closest(".menu-button");
  if (menu) {
    const nav = document.querySelector(".nav");
    nav.classList.toggle("open");
    menu.setAttribute("aria-expanded", nav.classList.contains("open"));
  }
});

const globalSearch = document.querySelector("#global-search");
if (globalSearch) globalSearch.addEventListener("keydown", event => {
  if (event.key === "Enter") location.href = `shop.html?search=${encodeURIComponent(globalSearch.value)}`;
});
document.querySelector("#year").textContent = new Date().getFullYear();
