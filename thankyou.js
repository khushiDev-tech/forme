function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;"
  }[char]));
}

function readCheckout() {
  const raw = sessionStorage.getItem("beyoung-order");
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    if (parsed && parsed.checkoutId && Array.isArray(parsed.items) && parsed.items.length) return parsed;
  } catch (error) {
    return null;
  }
  return null;
}

const checkout = readCheckout();
const list = document.getElementById("order-lines");
const checkoutId = document.getElementById("checkout-id");
if (!checkout || !list || !checkoutId) {
  location.replace("cart.html");
} else {
  checkoutId.textContent = checkout.checkoutId;
  list.innerHTML = checkout.items.map((item) => {
    const detail = [
      item.size ? "Size " + item.size : "",
      item.qty ? "Qty " + item.qty : ""
    ].filter(Boolean).join(" · ");
    return `<li>
      <strong>${escapeHtml(item.name || "Product")}</strong>
      ${detail ? `<span>${escapeHtml(detail)}</span>` : ""}
    </li>`;
  }).join("");
}
