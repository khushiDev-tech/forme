function money(amount) {
  return "₹" + amount.toLocaleString("en-IN");
}

function paintCart() {
  const bag = readBag();
  const lines = document.getElementById("cart-lines");
  const empty = document.getElementById("cart-empty");
  const layout = document.getElementById("cart-layout");
  const count = bagCount(bag);
  document.getElementById("cart-count").textContent = count + (count === 1 ? " item" : " items");
  if (!bag.length) {
    empty.hidden = false;
    layout.hidden = true;
    return;
  }
  empty.hidden = true;
  layout.hidden = false;
  lines.innerHTML = bag.map((item, index) => `
    <article class="bag-line">
      <a href="${item.id ? "pdp.html?id=" + encodeURIComponent(item.id) : "plp.html"}">
        <img src="${item.img || ""}" alt="${item.name}" />
      </a>
      <div>
        <strong>${item.name}</strong>
        <p>${item.size ? "Size " + item.size : "One size"}</p>
        <div class="qty" data-index="${index}">
          <button type="button" data-step="-1" aria-label="Decrease quantity">−</button>
          <span>${lineQty(item)}</span>
          <button type="button" data-step="1" aria-label="Increase quantity">+</button>
        </div>
        <button class="text-btn" type="button" data-remove="${index}">Remove</button>
      </div>
      <b>${money(item.price * lineQty(item))}</b>
    </article>`).join("");
  const total = bagTotal(bag);
  document.getElementById("sum-sub").textContent = money(total);
  document.getElementById("sum-total").textContent = money(total);
}

document.getElementById("cart-lines").addEventListener("click", (event) => {
  const step = event.target.closest("[data-step]");
  const remove = event.target.closest("[data-remove]");
  if (!step && !remove) return;
  const bag = readBag();
  if (step) {
    const index = Number(step.parentElement.dataset.index);
    const next = lineQty(bag[index]) + Number(step.dataset.step);
    if (next < 1) bag.splice(index, 1);
    else bag[index].qty = next;
  } else {
    bag.splice(Number(remove.dataset.remove), 1);
  }
  writeBag(bag);
  renderShopBag();
  paintCart();
});

const goCheckout = document.getElementById("go-checkout");
if (goCheckout && !currentUser()) goCheckout.href = "signin.html?next=checkout.html";

paintCart();
