const CATS = {
  shirts: {
    title: "Shirts for Men",
    blurb: "Shirts for men do a lot of work. One good shirt fits college, the office, a date and a weekend plan."
  },
  trousers: {
    title: "Trousers for Men",
    blurb: "Airy cotton trousers, Korean pants and chinos. Nine fits, ready to filter by colour."
  },
  cargos: {
    title: "Cargo Pants for Men",
    blurb: "Pocket-heavy cargos in cotton and denim. Pick a colour and open a pair for the size."
  },
  polos: {
    title: "Polo T-shirts for Men",
    blurb: "Rugby stripes, acid wash and knit polos. Nine polos from the FORME polo edit."
  },
  winter: {
    title: "Winterwear for Men",
    blurb: "Fleece, zip-up jackets and rib knits for the colder days."
  },
  arrivals: {
    title: "New Arrivals",
    blurb: "Get them before everyone else does. Fresh shirts, flannel and winter layers."
  },
  jeans: {
    title: "Jeans for Men",
    blurb: "Regular and baggy jeans. Nine washes, from black to overdyed colour."
  },
  fullsleeve: {
    title: "Full Sleeve T-shirts for Men",
    blurb: "Full-sleeve rugby polos and heavier tees for when a half sleeve is not enough."
  },
  pyjamas: {
    title: "Pyjamas for Men",
    blurb: "Loose-fit and regular-fit pyjama pants. Nine colours for home and the weekend."
  },
  "launch-corduroy": {
    title: "Corduroy Shirts",
    blurb: "Textured corduroy shirts for outing plans. Nine colours from the new launch."
  },
  "launch-striped": {
    title: "Striped Pants",
    blurb: "Pinstripe trousers and easy pants for after-hours."
  },
  "launch-flannel": {
    title: "Flannel Shirts",
    blurb: "Checked and solid flannel shirts from the new launch."
  },
  "launch-cotton": {
    title: "Cotton Pants",
    blurb: "Airy cotton pants for everyday plans. Nine colours."
  },
  "launch-oxford": {
    title: "Oxford Shirts",
    blurb: "Crisp oxford shirts for 9-to-5. Plain and striped."
  },
  "launch-regular": {
    title: "Plain Cotton Shirts",
    blurb: "Easy cotton shirts for the weekend. Nine solid colours."
  },
  "combo-loose-pj": {
    title: "Loose-Fit Pyjamas · Pick any 2",
    blurb: "Pick any 2 loose-fit pyjama pants from these nine."
  },
  "combo-plain-shirts": {
    title: "Plain Shirts · Pick any 3",
    blurb: "Pick any 3 plain cotton shirts from these nine."
  },
  "combo-polo": {
    title: "Polo T-shirts · Pick any 3",
    blurb: "Pick any 3 polos from these nine."
  },
  "combo-satin": {
    title: "Double Cuff Satin Shirts · Pick any 2",
    blurb: "Pick any 2 satin shirts from these nine."
  },
  "combo-regular-pj": {
    title: "Regular-Fit Pyjamas · Pick any 2",
    blurb: "Pick any 2 regular-fit pyjamas from these nine."
  },
  "combo-plain-tee": {
    title: "Plain T-shirts · Pick any 3",
    blurb: "Pick any 3 plain t-shirts from these nine."
  },
  "combo-melange": {
    title: "Melange Polos · Pick any 2",
    blurb: "Melange and textured polos. Pick any 2 from these nine."
  },
  "combo-jacquard": {
    title: "Jacquard T-shirts",
    blurb: "Jacquard tees and polos. Nine textured picks."
  },
  "combo-jogger": {
    title: "Single Pocket Joggers",
    blurb: "Cargo joggers from the combo edit. Nine colours."
  },
  "tee-printed": {
    title: "Printed T-shirts",
    blurb: ""
  },
  "tee-active": {
    title: "Active T-shirts",
    blurb: ""
  },
  "tee-regular": {
    title: "Regular Fit T-shirts",
    blurb: ""
  },
  "tee-oversize": {
    title: "Oversized T-shirts",
    blurb: ""
  },
  "tee-plus": {
    title: "Plus Size T-shirts",
    blurb: ""
  },
  "tee-all": {
    title: "T-shirts",
    blurb: ""
  },
  linen: {
    title: "Linen Shirts",
    blurb: ""
  },
  "women-top": {
    title: "Women's Topwear",
    blurb: ""
  },
  "women-bottom": {
    title: "Women's Bottomwear",
    blurb: ""
  },
  "women-all": {
    title: "Shop For Women",
    blurb: ""
  },
  airy: {
    title: "Airy Cotton Trousers",
    blurb: ""
  },
  korean: {
    title: "Korean Pants",
    blurb: ""
  },
  chinos: {
    title: "Chinos",
    blurb: ""
  },
  pinstripe: {
    title: "Pinstripe Trousers",
    blurb: ""
  },
  boxers: {
    title: "Boxers",
    blurb: ""
  }
};

const params = new URLSearchParams(location.search);
const query = (params.get("q") || "").trim();
const asked = params.get("cat");
const cat = query ? "" : (CATS[asked] ? asked : "shirts");
const meta = query ? { title: "Search" } : CATS[cat];
const seenIds = new Set();
const queryWords = query.toLowerCase().split(/\s+/).filter(Boolean);

function productText(item) {
  return [item.name, item.cat, item.color, item.fabric, item.fit, item.kind, item.pattern, item.list]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}

function fitOf(item) {
  const blob = `${item.fit || ""} ${item.name || ""} ${item.id || ""}`.toLowerCase();
  if (blob.includes("oversize")) return "oversized";
  if (blob.includes("relaxed") || blob.includes("baggy") || blob.includes("loose")) return "relaxed";
  return "regular";
}

const pool = PRODUCTS.filter((item) => {
  if (seenIds.has(item.id)) return false;
  const inCat = query
    ? queryWords.every((word) => productText(item).includes(word))
    : item.list === cat || (item.groups || []).includes(cat);
  if (!inCat) return false;
  seenIds.add(item.id);
  return true;
});

const BANNERS = {
  shirts: "image/site/hero-shirts.jpg",
  trousers: "image/site/hero-trousers.jpg",
  cargos: "image/site/cat-cargos.jpg",
  polos: "image/site/cat-polos.jpg",
  winter: "image/site/winter-banner.jpg",
  arrivals: "image/site/hero-season.jpg",
  jeans: "image/site/cat-jeans.jpg",
  fullsleeve: "image/site/cat-fullsleeve.jpg",
  pyjamas: "image/site/cat-pyjamas.jpg",
  "launch-corduroy": "image/site/launch-corduroy.jpg",
  "launch-striped": "image/site/launch-striped.jpg",
  "launch-flannel": "image/site/launch-flannel.jpg",
  "launch-cotton": "image/site/launch-cotton.jpg",
  "launch-oxford": "image/site/launch-oxford.jpg",
  "launch-regular": "image/site/launch-recycled.jpg",
  "combo-loose-pj": "image/site/combo-pyjama.png",
  "combo-plain-shirts": "image/site/combo-plain-shirts.png",
  "combo-polo": "image/site/combo-polo.png",
  "combo-satin": "image/site/combo-satin.png",
  "combo-regular-pj": "image/site/combo-regular-pj.png",
  "combo-plain-tee": "image/site/combo-plain-tee.png",
  "combo-melange": "image/site/combo-melange.png",
  "combo-jacquard": "image/site/combo-jacquard.png",
  "combo-jogger": "image/site/combo-jogger.png",
  "tee-printed": "image/site/catprod/brick-red-rock-and-roll-hd-printed-oversized-tshirt.jpg",
  "tee-active": "image/site/catprod/lavender-raglan-oversized-t-shirt-for-men.jpg",
  "tee-regular": "image/site/catprod/space-grey-plain-t-shirt.jpg",
  "tee-oversize": "image/site/catprod/lilac-white-color-block-oversized-t-shirt-for-men.jpg",
  "tee-plus": "image/site/catprod/plain-space-grey-plus-size-t-shirt.jpg",
  "tee-all": "image/site/hero-season.jpg",
  linen: "image/site/catprod/faded-yellow-linen-shirt-for-men.jpg",
  "women-top": "image/site/catprod/dream_blue_womens_plain_t-shirt.jpg",
  "women-bottom": "image/site/catprod/plain-black-women-boxer.jpg",
  "women-all": "image/site/catprod/peeping-panda-womens-printed-half-sleeve-t-shirt.jpg",
  airy: "image/site/catprod/sage-green-relaxed-fit-pants.jpg",
  korean: "image/site/catprod/black-solid-korean-pants.jpg",
  chinos: "image/site/catprod/camel-beige-chinos-for-men.jpg",
  pinstripe: "image/site/catprod/navy-blue-striped-relaxed-fit-pants.jpg",
  boxers: "image/site/catprod/plain-sage-green-mens-boxer.jpg"
};

document.title = (query ? `Results for “${query}”` : meta.title) + " — FORME.";
document.getElementById("plp-title").textContent = query ? `Results for “${query}”` : meta.title;
document.getElementById("crumb-current").textContent = query ? "Search" : meta.title;
const banner = document.getElementById("plp-banner");
if (query) {
  banner.hidden = true;
} else {
  banner.src = BANNERS[cat] || "image/site/hero-season.jpg";
  banner.alt = meta.title;
}
document.getElementById("kind-row").hidden = cat !== "shirts";
document.getElementById("fabric-group").hidden = !query && cat !== "shirts";

const state = { kind: "all", colors: new Set(), fabrics: new Set(), fits: new Set(), sort: "featured" };
const grid = document.getElementById("plp-grid");
const count = document.getElementById("plp-count");

function matches(item) {
  const kindOk = state.kind === "all" || item.kind === state.kind;
  const colorOk = state.colors.size === 0 || state.colors.has(item.color);
  const fabricOk = state.fabrics.size === 0 || [...state.fabrics].some((fabric) => productText(item).includes(fabric));
  const fitOk = state.fits.size === 0 || state.fits.has(fitOf(item));
  return kindOk && colorOk && fabricOk && fitOk;
}

function renderPlp() {
  const items = pool.filter(matches);
  if (state.sort === "low") items.sort((a, b) => a.price - b.price);
  if (state.sort === "high") items.sort((a, b) => b.price - a.price);
  count.textContent = `(${items.length} Products)`;
  grid.innerHTML = items.map((item) => `
    <a class="plp-card" href="pdp.html?id=${item.id}&cat=${query ? (item.list || "shirts") : cat}">
      ${item.badge ? `<span class="badge best">${item.badge}</span>` : ""}
      ${wishMarkup(item.id)}
      <img src="${item.img}" alt="${item.name}" />
      <strong>${item.name}</strong>
      <small>${item.cat}</small>
      <span class="price"><b>${rupee(item.price)}</b> <s>${rupee(item.mrp)}</s> <em>(${offLabel(item)}% OFF)</em></span>
    </a>`).join("") || "<p>No products match these filters.</p>";
}

document.querySelectorAll("[data-kind]").forEach((button) => {
  button.addEventListener("click", () => {
    state.kind = button.dataset.kind;
    document.querySelectorAll("[data-kind]").forEach((pill) => {
      pill.classList.toggle("is-active", pill === button);
    });
    renderPlp();
  });
});

document.querySelectorAll("[data-color]").forEach((input) => {
  input.addEventListener("change", () => {
    if (input.checked) state.colors.add(input.dataset.color);
    else state.colors.delete(input.dataset.color);
    renderPlp();
  });
});

document.querySelectorAll("[data-fabric]").forEach((input) => {
  input.addEventListener("change", () => {
    const fabric = input.dataset.fabric.toLowerCase();
    if (input.checked) state.fabrics.add(fabric);
    else state.fabrics.delete(fabric);
    renderPlp();
  });
});

document.querySelectorAll("[data-fit]").forEach((input) => {
  input.addEventListener("change", () => {
    if (input.checked) state.fits.add(input.dataset.fit);
    else state.fits.delete(input.dataset.fit);
    renderPlp();
  });
});

document.getElementById("plp-sort").addEventListener("change", (event) => {
  state.sort = event.target.value;
  renderPlp();
});

document.getElementById("clear-filters").addEventListener("click", () => {
  state.colors.clear();
  state.fabrics.clear();
  state.fits.clear();
  state.kind = "all";
  document.querySelectorAll(".filter-card input").forEach((input) => { input.checked = false; });
  document.querySelectorAll("[data-kind]").forEach((pill) => {
    pill.classList.toggle("is-active", pill.dataset.kind === "all");
  });
  renderPlp();
});

renderPlp();
