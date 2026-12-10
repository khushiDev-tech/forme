if (!currentUser()) {
  location.replace("signin.html?next=checkout.html");
}

function money(amount) {
  return "₹" + amount.toLocaleString("en-IN");
}

const bag = readBag();
const form = document.getElementById("checkout-form");
const empty = document.getElementById("cart-empty");

if (!bag.length) {
  empty.hidden = false;
  form.hidden = true;
} else {
  const total = bagTotal(bag);
  document.getElementById("co-lines").innerHTML = bag.map((item) => `
    <article class="bag-line">
      <img src="${item.img || ""}" alt="" />
      <div>
        <strong>${item.name}</strong>
        <p>${item.size ? "Size " + item.size : "One size"} · Qty ${lineQty(item)}</p>
      </div>
      <b>${money(item.price * lineQty(item))}</b>
    </article>`).join("");
  document.getElementById("sum-sub").textContent = money(total);
  document.getElementById("sum-total").textContent = money(total);

  const user = currentUser();
  if (user) {
    const bits = (user.name || "").trim().split(/\s+/);
    document.getElementById("co-first").value = bits[0] || "";
    document.getElementById("co-last").value = bits.slice(1).join(" ");
    document.getElementById("co-email").value = user.email || "";
    const saved = readUsers().find((item) => item.email === user.email);
    if (saved && saved.pincode) document.getElementById("co-pin").value = saved.pincode;
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const phone = document.getElementById("co-phone").value.trim();
  const pin = document.getElementById("co-pin").value.trim();
  const note = document.getElementById("co-error");
  if (!/^\d{10}$/.test(phone)) {
    note.hidden = false;
    note.textContent = "Enter a 10-digit mobile number.";
    return;
  }
  if (!/^\d{6}$/.test(pin)) {
    note.hidden = false;
    note.textContent = "Enter a 6-digit pincode.";
    return;
  }
  if (!currentUser()) {
    location.href = "signin.html?next=checkout.html";
    return;
  }
  note.hidden = true;
  const checkout = {
    checkoutId: newCheckoutId(),
    items: bag.map((item) => ({
      name: item.name,
      size: item.size || "",
      qty: lineQty(item)
    }))
  };
  writeBag([]);
  sessionStorage.setItem("beyoung-order", JSON.stringify(checkout));
  location.href = "thankyou.html";
});

function newCheckoutId() {
  const bytes = new Uint8Array(8);
  if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(bytes);
  else {
    for (let i = 0; i < bytes.length; i += 1) bytes[i] = Math.floor(Math.random() * 256);
  }
  const body = Array.from(bytes, (value) => value.toString(16).padStart(2, "0")).join("").toUpperCase();
  return "CK" + body;
}
