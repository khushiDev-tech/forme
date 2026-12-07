const order = sessionStorage.getItem("beyoung-order");
if (!order) {
  location.replace("cart.html");
} else {
  document.getElementById("order-id").textContent = order;
}
