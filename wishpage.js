function money(amount) {
  return "₹" + amount.toLocaleString("en-IN");
}

function paintWishPage() {
  const ids = readWish();
  const items = ids.map((id) => PRODUCTS.find((item) => item.id === id)).filter(Boolean);
  const empty = document.getElementById("wish-empty");
  const layout = document.getElementById("wish-layout");
  document.getElementById("wish-total").textContent = items.length + (items.length === 1 ? " item" : " items");
  if (!items.length) {
    empty.hidden = false;
    layout.hidden = true;
    document.getElementById("wish-lines").innerHTML = "";
    return;
  }
  empty.hidden = true;
  layout.hidden = false;
  document.getElementById("wish-lines").innerHTML = items.map((item) => `
    <article class="bag-line">
      <a href="pdp.html?id=${item.id}"><img src="${item.img}" alt="${item.name}" /></a>
      <div>
        <strong>${item.name}</strong>
        <p>${item.cat}</p>
        <button class="text-btn" type="button" data-remove-wish="${item.id}">Remove</button>
      </div>
      <b>${money(item.price)}</b>
    </article>`).join("");
}

document.getElementById("wish-lines").addEventListener("click", (event) => {
  const button = event.target.closest("[data-remove-wish]");
  if (!button) return;
  const id = button.dataset.removeWish;
  saveWish(readWish().filter((item) => item !== id));
});

paintWishPage();
