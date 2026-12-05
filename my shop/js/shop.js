let activeCategory = new URLSearchParams(location.search).get("category") || "All";
let searchTerm = new URLSearchParams(location.search).get("search") || "";
const categories = ["All", "Sneakers", "Men", "Women", "Running", "Lifestyle", "Basketball", "Classic"];

function card(product, index) {
  return `<article class="card" style="animation-delay:${index * 45}ms">
    <div class="card-media"><img src="${product.image}" alt="${product.name} sneaker">${product.badge ? `<span class="card-badge">${product.badge}</span>` : ""}<button class="heart" aria-label="Save ${product.name}">♡</button></div>
    <div class="card-body"><div class="card-meta"><span>${product.brand}</span><span>${product.gender} / ${product.category}</span></div><h3>${product.name}</h3><div class="card-foot"><strong class="price">GH₵${product.price}</strong><button class="add-button" data-add="${product.id}" aria-label="Add ${product.name} to bag">+</button></div></div>
  </article>`;
}

function render() {
  const sort = document.querySelector("#sort").value;
  let list = window.SNEAKERS.filter(product => {
    const matchesCategory = activeCategory === "All" ||
      activeCategory === "Sneakers" ||
      product.category === activeCategory ||
      product.gender === activeCategory;
    const haystack = `${product.name} ${product.brand} ${product.category} ${product.gender}`.toLowerCase();
    return matchesCategory && haystack.includes(searchTerm.toLowerCase());
  });
  if (sort === "low") list.sort((a, b) => a.price - b.price);
  if (sort === "high") list.sort((a, b) => b.price - a.price);
  document.querySelector("#product-grid").innerHTML = list.length
    ? list.map(card).join("")
    : '<p class="no-results">No sneakers match that search.</p>';
  document.querySelector("#result-count").textContent = `${list.length} result${list.length === 1 ? "" : "s"}`;
}

document.querySelector("#filters").innerHTML = categories.map(category =>
  `<button class="filter${category === activeCategory ? " active" : ""}" data-filter="${category}">${category}</button>`
).join("");

document.querySelector("#search").value = searchTerm;
render();

document.addEventListener("click", event => {
  const filter = event.target.closest("[data-filter]");
  if (filter) {
    activeCategory = filter.dataset.filter;
    document.querySelectorAll("[data-filter]").forEach(el => el.classList.toggle("active", el === filter));
    render();
  }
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

document.querySelector("#search").addEventListener("input", event => {
  searchTerm = event.target.value;
  render();
});
document.querySelector("#sort").addEventListener("change", render);

const globalSearch = document.querySelector("#global-search");
if (globalSearch) globalSearch.addEventListener("keydown", event => {
  if (event.key === "Enter") {
    searchTerm = globalSearch.value;
    document.querySelector("#search").value = searchTerm;
    render();
    document.querySelector("[data-search-close]").click();
  }
});
document.querySelector("#year").textContent = new Date().getFullYear();
