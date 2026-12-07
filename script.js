const looks = [
  { name: "Corduroy Shirt", price: 1499, cat: "shirt", img: "image/Corduroy%20Shirt.webp" },
  { name: "Flannel Shirt", price: 1299, cat: "shirt", img: "image/Flannel%20Shirt.webp" },
  { name: "Plain Shirt", price: 999, cat: "shirt", img: "image/Plain%20Shirt.webp" },
  { name: "Oxford Shirt", price: 1199, cat: "shirt", img: "image/shirt%201.webp" },
  { name: "Linen Shirt", price: 1399, cat: "shirt", img: "image/shirt%203.webp" },
  { name: "Satin Shirt", price: 1599, cat: "shirt", img: "image/shirt%204.webp" },
  { name: "Checked Shirt", price: 1099, cat: "shirt", img: "image/shirt%205.webp" },
  { name: "Casual Shirt", price: 999, cat: "shirt", img: "image/shirt%206.webp" },
  { name: "Polo Sweatshirt", price: 1299, cat: "knit", img: "image/Polo%20Sweatshirt.webp" },
  { name: "Sweatshirt", price: 1199, cat: "knit", img: "image/Sweatshirt.webp" },
  { name: "Hoodie", price: 1499, cat: "knit", img: "image/Sweatshirt%202.webp" },
  { name: "Regular Jacket", price: 2499, cat: "outerwear", img: "image/Regular%20Fit%20Jacket.webp" },
  { name: "Suede Jacket", price: 2999, cat: "outerwear", img: "image/Suede%20Regular%20Fit%20Jacket%202.webp" },
  { name: "Winter Jacket", price: 2799, cat: "outerwear", img: "image/jacket.webp" },
  { name: "Cotton Trousers", price: 1599, cat: "denim", img: "image/Cotton%20Trousers.webp" },
  { name: "Gurkha Pants", price: 1799, cat: "denim", img: "image/gurkha%20pants.webp" }
];

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0
});

const grid = document.getElementById("grid");
const empty = document.getElementById("empty");
const lightbox = document.getElementById("lightbox");
const searchBar = document.getElementById("search-bar");
const searchInput = document.getElementById("search-input");
const nav = document.getElementById("nav");

const BAG_KEY = "beyoung-bag";

function readBag() {
  try {
    return JSON.parse(localStorage.getItem(BAG_KEY) || "[]");
  } catch (error) {
    return [];
  }
}

function saveBag() {
  localStorage.setItem(BAG_KEY, JSON.stringify(bag));
}

let current = null;
let bag = readBag();
let activeFilter = "all";

function visibleLooks() {
  const query = searchInput.value.trim().toLowerCase();
  return looks.filter((look) => {
    const matchesFilter = activeFilter === "all" || look.cat === activeFilter;
    const matchesQuery = !query || look.name.toLowerCase().includes(query) || look.cat.includes(query);
    return matchesFilter && matchesQuery;
  });
}

function render() {
  if (!grid) return;
  const items = visibleLooks();
  grid.innerHTML = "";
  empty.hidden = items.length > 0;

  items.forEach((look) => {
    const card = document.createElement("button");
    card.className = "card";
    card.type = "button";
    card.innerHTML = `
      <img src="${look.img}" alt="${look.name}" />
      <span class="card-meta">
        <strong>${look.name}</strong>
        <span>${inr.format(look.price)}</span>
      </span>`;
    card.addEventListener("click", () => openLook(look));
    grid.appendChild(card);
  });
}

function setFilter(filter) {
  activeFilter = filter;
  document.querySelectorAll(".chip").forEach((chip) => {
    chip.classList.toggle("is-active", chip.dataset.filter === filter);
  });
  render();
}

function openLook(look) {
  current = look;
  document.getElementById("lightbox-img").src = look.img;
  document.getElementById("lightbox-img").alt = look.name;
  document.getElementById("lightbox-cat").textContent = look.cat;
  document.getElementById("lightbox-name").textContent = look.name;
  document.getElementById("lightbox-price").textContent = inr.format(look.price);
  lightbox.hidden = false;
}

function renderBag() {
  const list = document.getElementById("bag-list");
  const total = bag.reduce((sum, item) => sum + item.price * (item.qty || 1), 0);
  const count = bag.reduce((sum, item) => sum + (item.qty || 1), 0);
  document.getElementById("bag-count").textContent = String(count);
  document.getElementById("bag-total").textContent = inr.format(total);
  list.innerHTML = bag.length
    ? bag.map((item) => `<li><span>${item.name}${item.size ? " · " + item.size : ""}${(item.qty || 1) > 1 ? " × " + item.qty : ""}</span><span>${inr.format(item.price * (item.qty || 1))}</span></li>`).join("")
    : "<li><span>Your bag is empty.</span></li>";
}

function toggleDrawer(open) {
  document.getElementById("drawer").hidden = !open;
  document.getElementById("backdrop").hidden = !open;
}

document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => setFilter(chip.dataset.filter));
});

document.querySelectorAll("a[data-filter]").forEach((link) => {
  link.addEventListener("click", (event) => {
    const lookbook = document.getElementById("lookbook");
    if (!lookbook) return;
    event.preventDefault();
    setFilter(link.dataset.filter);
    nav.classList.remove("is-open");
    document.getElementById("menu-btn").setAttribute("aria-expanded", "false");
    lookbook.scrollIntoView();
  });
});

document.querySelectorAll(".drop > button").forEach((button) => {
  button.addEventListener("click", () => {
    const drop = button.parentElement;
    const open = drop.classList.toggle("is-open");
    button.setAttribute("aria-expanded", String(open));
  });
});

const heroTrack = document.getElementById("hero-track");
const heroSlides = [...heroTrack.children];
const heroDots = [...document.querySelectorAll(".hero-dot")];
let heroIndex = 0;

function layoutHero() {
  const slideWidth = heroSlides[0].getBoundingClientRect().width;
  heroTrack.style.transform = `translateX(${-heroIndex * slideWidth}px)`;
  heroDots.forEach((dot, index) => {
    dot.classList.toggle("is-active", index === heroIndex);
  });
}

function showHero(index) {
  heroIndex = (index + heroSlides.length) % heroSlides.length;
  layoutHero();
}

heroDots.forEach((dot, index) => {
  dot.addEventListener("click", () => showHero(index));
});

heroSlides.forEach((slide, index) => {
  slide.addEventListener("click", (event) => {
    if (event.target.closest("a") || index === heroIndex) return;
    showHero(index);
  });
});

window.addEventListener("resize", layoutHero);
layoutHero();
setInterval(() => showHero(heroIndex + 1), 6000);

document.getElementById("close-lightbox").addEventListener("click", () => {
  lightbox.hidden = true;
});

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.hidden = true;
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    lightbox.hidden = true;
    toggleDrawer(false);
    searchBar.hidden = true;
  }
});

document.getElementById("add-bag").addEventListener("click", () => {
  if (!current) return;
  const found = bag.find((line) => line.name === current.name && (line.size || "") === (current.size || ""));
  if (found) found.qty = (found.qty || 1) + 1;
  else bag.push({ ...current, qty: 1 });
  saveBag();
  location.href = "cart.html";
});

document.getElementById("bag-btn").addEventListener("click", () => {
  location.href = "cart.html";
});
document.getElementById("close-drawer").addEventListener("click", () => toggleDrawer(false));
document.getElementById("backdrop").addEventListener("click", () => toggleDrawer(false));

document.getElementById("menu-btn").addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  document.getElementById("menu-btn").setAttribute("aria-expanded", String(open));
});

document.getElementById("newsletter").addEventListener("submit", (event) => {
  event.preventDefault();
  event.currentTarget.reset();
  document.getElementById("form-note").hidden = false;
});

document.getElementById("combo-next").addEventListener("click", () => {
  const row = document.getElementById("combo-row");
  row.scrollBy({ left: 292, behavior: "smooth" });
});

document.getElementById("launch-next").addEventListener("click", () => {
  document.getElementById("launch-row").scrollBy({ left: 207, behavior: "smooth" });
});

document.getElementById("cat-next").addEventListener("click", () => {
  document.getElementById("cat-row").scrollBy({ left: 189, behavior: "smooth" });
});

document.querySelectorAll("[data-arrival]").forEach((button) => {
  button.addEventListener("click", () => {
    const kind = button.dataset.arrival;
    document.querySelectorAll("[data-arrival]").forEach((pill) => {
      pill.classList.toggle("is-active", pill === button);
    });
    document.querySelectorAll(".arrival-card").forEach((card) => {
      card.hidden = kind !== "all" && card.dataset.kind !== kind;
    });
  });
});

render();
renderBag();
