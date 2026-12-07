const WISH_KEY = "beyoung-wish";

function readWish() {
  try {
    return JSON.parse(localStorage.getItem(WISH_KEY) || "[]");
  } catch (error) {
    return [];
  }
}

function saveWish(next) {
  localStorage.setItem(WISH_KEY, JSON.stringify(next));
  paintWishCount();
  if (typeof paintWishPage === "function") paintWishPage();
}

function paintWishCount() {
  const count = document.getElementById("wish-count");
  const link = document.querySelector(".wish-nav");
  const total = readWish().length;
  if (count) count.textContent = String(total);
  if (link) link.classList.toggle("is-on", total > 0);
}

function wishMarkup(id) {
  const saved = readWish().includes(id);
  return `<button class="wish${saved ? " is-saved" : ""}" type="button" data-wish="${id}" aria-label="Wishlist" aria-pressed="${saved}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.2 4.8 13a4.2 4.2 0 0 1 6-6L12 8.2 13.2 7a4.2 4.2 0 0 1 6 6L12 20.2z"/></svg></button>`;
}

function mountWishes(root) {
  (root || document).querySelectorAll(".plp-card, .arrival-card, .product-card").forEach((card) => {
    if (card.querySelector(".wish")) return;
    const id = card.dataset.id || new URL(card.getAttribute("href") || "", location.href).searchParams.get("id");
    if (!id) return;
    card.insertAdjacentHTML("afterbegin", wishMarkup(id));
  });
}

document.addEventListener("click", (event) => {
  const button = event.target.closest(".wish");
  if (!button) return;
  event.preventDefault();
  event.stopPropagation();
  const id = button.dataset.wish;
  const list = readWish();
  const next = list.includes(id) ? list.filter((item) => item !== id) : list.concat(id);
  saveWish(next);
  const saved = next.includes(id);
  document.querySelectorAll(`.wish[data-wish="${id}"]`).forEach((item) => {
    item.classList.toggle("is-saved", saved);
    item.setAttribute("aria-pressed", String(saved));
  });
}, true);

mountWishes();
paintWishCount();
