function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;"
  }[char]));
}

function readOrders() {
  const raw = sessionStorage.getItem("beyoung-order");
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length) return parsed;
  } catch (error) {
    return [{ orderId: raw, name: "Order", size: "", qty: 1 }];
  }
  return null;
}

const orders = readOrders();
const list = document.getElementById("order-lines");
if (!orders || !list) {
  location.replace("cart.html");
} else {
  list.innerHTML = orders.map((item) => {
    const detail = [
      item.size ? "Size " + item.size : "",
      item.qty ? "Qty " + item.qty : ""
    ].filter(Boolean).join(" · ");
    return `<li>
      <strong>${escapeHtml(item.name || "Product")}</strong>
      ${detail ? `<span>${escapeHtml(detail)}</span>` : ""}
      <b>${escapeHtml(item.orderId)}</b>
    </li>`;
  }).join("");
}
