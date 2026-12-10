const params = new URLSearchParams(location.search);
const product = productById(params.get("id"));
const images = product.images && product.images.length ? product.images : [product.img];
let active = 0;
let size = "M";

const CAT_TITLES = {
  shirts: "Shirts for Men",
  trousers: "Trousers for Men",
  cargos: "Cargo Pants for Men",
  polos: "Polo T-shirts for Men",
  winter: "Winterwear for Men",
  arrivals: "New Arrivals",
  jeans: "Jeans for Men",
  fullsleeve: "Full Sleeve T-shirts for Men",
  pyjamas: "Pyjamas for Men",
  "launch-corduroy": "Corduroy Shirts",
  "launch-striped": "Striped Pants",
  "launch-flannel": "Flannel Shirts",
  "launch-cotton": "Cotton Pants",
  "launch-oxford": "Oxford Shirts",
  "launch-regular": "Plain Cotton Shirts",
  "combo-loose-pj": "Loose-Fit Pyjamas",
  "combo-plain-shirts": "Plain Shirts",
  "combo-polo": "Polo T-shirts",
  "combo-satin": "Double Cuff Satin Shirts",
  "combo-regular-pj": "Regular-Fit Pyjamas",
  "combo-plain-tee": "Plain T-shirts",
  "combo-melange": "Melange Polos",
  "combo-jacquard": "Jacquard T-shirts",
  "combo-jogger": "Single Pocket Joggers",
  "tee-printed": "Printed T-shirts",
  "tee-active": "Active T-shirts",
  "tee-regular": "Regular Fit T-shirts",
  "tee-oversize": "Oversized T-shirts",
  "tee-plus": "Plus Size T-shirts",
  "tee-all": "T-shirts",
  linen: "Linen Shirts",
  "women-top": "Women's Topwear",
  "women-bottom": "Women's Bottomwear",
  "women-all": "Shop For Women",
  airy: "Airy Cotton Trousers",
  korean: "Korean Pants",
  chinos: "Chinos",
  pinstripe: "Pinstripe Trousers",
  boxers: "Boxers"
};

document.title = product.name + " — FORME.";
document.getElementById("crumb-name").textContent = product.name;
const fromCat = params.get("cat");
const crumbKey = CAT_TITLES[fromCat] ? fromCat : (product.list || "shirts");
const crumbCat = document.getElementById("crumb-cat");
crumbCat.textContent = CAT_TITLES[crumbKey] || "Shirts for Men";
crumbCat.href = "plp.html?cat=" + crumbKey;
document.getElementById("pdp-name").textContent = product.name;
document.getElementById("pdp-price").innerHTML = `<b>${rupee(product.price)}</b> <s>${rupee(product.mrp)}</s> <em>${offLabel(product)}% OFF</em>`;
document.getElementById("pdp-color").textContent = `(${product.color})`;
const DESCRIPTIONS = {
  trousers: "Cotton trousers with a clean fall. Pair them with a shirt or polo.",
  cargos: "Cargo pants with extra pockets. Easy for college and travel.",
  polos: "A polo for college, work and the weekend. Check the size, then tuck or leave it out.",
  winter: "Winter layer for colder days. Wear it over a tee or shirt.",
  jeans: "Denim with a regular or baggy fall. Pair it with a tee or shirt.",
  fullsleeve: "A full-sleeve top for when a half sleeve is not enough.",
  pyjamas: "Soft pyjama pants for home and slow weekends."
};
document.getElementById("pdp-desc").textContent = DESCRIPTIONS[crumbKey] || DESCRIPTIONS[product.list] || "A regular-fit piece for college, work and the weekend. Check the size, then add it to your bag.";

const stage = document.getElementById("pdp-stage");
const thumbs = document.getElementById("pdp-thumbs");

function paint() {
  const badge = product.badge ? `<span class="badge best">${product.badge}</span>` : "";
  stage.innerHTML = `${badge}${wishMarkup(product.id)}<img src="${images[active]}" alt="${product.name}" />`;
  thumbs.querySelectorAll("button").forEach((button, index) => {
    button.classList.toggle("is-active", index === active);
  });
}

thumbs.innerHTML = images.map((src, index) => `
  <button type="button" data-index="${index}" aria-label="Photo ${index + 1}">
    <img src="${src}" alt="" />
  </button>`).join("");

thumbs.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  active = Number(button.dataset.index);
  paint();
});

document.getElementById("spec-list").innerHTML = [
  ["Fabric", product.fabric],
  ["Collar", product.collar],
  ["Pattern", product.pattern],
  ["Fit", product.fit],
  ["Sleeve", product.sleeve],
  ["Style", product.style]
].map(([name, value]) => `<li><b>${name}:</b> ${value}</li>`).join("");

document.querySelectorAll(".sizes button").forEach((button) => {
  button.addEventListener("click", () => {
    size = button.dataset.size;
    document.querySelectorAll(".sizes button").forEach((item) => {
      item.classList.toggle("is-active", item === button);
    });
  });
});

function bagItem() {
  return { id: product.id, name: product.name, price: product.price, size, img: product.img };
}

document.getElementById("add-cart").addEventListener("click", () => addShopItem(bagItem(), "cart.html"));
document.getElementById("buy-now").addEventListener("click", () => {
  const next = currentUser() ? "checkout.html" : "signin.html?next=checkout.html";
  addShopItem(bagItem(), next);
});

document.getElementById("pin-check").addEventListener("click", () => {
  const pin = document.getElementById("pin").value.trim();
  const note = document.getElementById("pin-note");
  note.textContent = /^\d{6}$/.test(pin)
    ? "Delivery in 3–5 days. Free shipping on this order."
    : "Enter a 6-digit PIN code.";
});

const also = document.getElementById("also-grid");
also.innerHTML = PRODUCTS.filter((item) => item.id !== product.id).slice(0, 4).map((item) => `
  <a class="plp-card" href="pdp.html?id=${item.id}">
    ${wishMarkup(item.id)}
    <img src="${item.img}" alt="${item.name}" />
    <strong>${item.name}</strong>
    <small>${item.cat}</small>
    <span class="price"><b>${rupee(item.price)}</b> <s>${rupee(item.mrp)}</s> <em>(${offLabel(item)}% OFF)</em></span>
  </a>`).join("");

paint();
