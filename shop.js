const BAG_KEY = "beyoung-bag";

function readBag() {
  try {
    return JSON.parse(localStorage.getItem(BAG_KEY) || "[]");
  } catch (error) {
    return [];
  }
}

function writeBag(items) {
  localStorage.setItem(BAG_KEY, JSON.stringify(items));
}

function lineQty(item) {
  return item.qty || 1;
}

function bagCount(bag) {
  return bag.reduce((sum, item) => sum + lineQty(item), 0);
}

function bagTotal(bag) {
  return bag.reduce((sum, item) => sum + item.price * lineQty(item), 0);
}

function renderShopBag() {
  const bag = readBag();
  const list = document.getElementById("bag-list");
  const count = document.getElementById("bag-count");
  if (count) count.textContent = String(bagCount(bag));
  if (!list) return;
  document.getElementById("bag-total").textContent = "₹" + bagTotal(bag).toLocaleString("en-IN");
  list.innerHTML = bag.length
    ? bag.map((item) => `<li><span>${item.name}${item.size ? " · " + item.size : ""}${lineQty(item) > 1 ? " × " + lineQty(item) : ""}</span><span>₹${(item.price * lineQty(item)).toLocaleString("en-IN")}</span></li>`).join("")
    : "<li><span>Your bag is empty.</span></li>";
}

function toggleShopDrawer(open) {
  const drawer = document.getElementById("drawer");
  const backdrop = document.getElementById("backdrop");
  if (!drawer || !backdrop) return;
  drawer.hidden = !open;
  backdrop.hidden = !open;
}

function addShopItem(item, next) {
  const bag = readBag();
  const found = bag.find((line) => line.name === item.name && (line.size || "") === (item.size || ""));
  if (found) found.qty = lineQty(found) + (item.qty || 1);
  else bag.push({ ...item, qty: item.qty || 1 });
  writeBag(bag);
  if (next) {
    location.href = next;
    return;
  }
  renderShopBag();
  toggleShopDrawer(true);
}

document.getElementById("menu-btn").addEventListener("click", () => {
  const nav = document.getElementById("nav");
  const open = nav.classList.toggle("is-open");
  document.getElementById("menu-btn").setAttribute("aria-expanded", String(open));
});

document.querySelectorAll(".drop > button").forEach((button) => {
  button.addEventListener("click", () => {
    const open = button.parentElement.classList.toggle("is-open");
    button.setAttribute("aria-expanded", String(open));
  });
});

document.getElementById("bag-btn").addEventListener("click", () => {
  location.href = "cart.html";
});
const closeDrawer = document.getElementById("close-drawer");
if (closeDrawer) closeDrawer.addEventListener("click", () => toggleShopDrawer(false));
const backdrop = document.getElementById("backdrop");
if (backdrop) backdrop.addEventListener("click", () => toggleShopDrawer(false));

const newsletter = document.getElementById("newsletter");
if (newsletter) {
  newsletter.addEventListener("submit", (event) => {
    event.preventDefault();
    event.currentTarget.reset();
    document.getElementById("form-note").hidden = false;
  });
}

renderShopBag();
