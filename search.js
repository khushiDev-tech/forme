(function () {
  const actions = document.querySelector(".header-actions");
  const head = document.querySelector(".site-head");
  if (!actions || !head) return;

  if (!document.getElementById("search-btn")) {
    const button = document.createElement("button");
    button.className = "icon-btn";
    button.id = "search-btn";
    button.type = "button";
    button.setAttribute("aria-label", "Search");
    button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="M16 16.5 20 20.5" /></svg>';
    actions.insertBefore(button, actions.firstChild);
  }

  if (!document.getElementById("search-bar")) {
    const form = document.createElement("form");
    form.className = "search-bar";
    form.id = "search-bar";
    form.hidden = true;
    form.innerHTML = `
      <div class="container search-inner">
        <label class="sr-only" for="search-input">Search products</label>
        <input id="search-input" type="search" placeholder="Search shirts, jeans, polos" autocomplete="off" />
        <button class="text-btn" id="search-close" type="button">Close</button>
        <div class="search-results" id="search-results" hidden></div>
      </div>`;
    head.appendChild(form);
  }

  const bar = document.getElementById("search-bar");
  const input = document.getElementById("search-input");
  const inner = bar.querySelector(".search-inner");
  let panel = document.getElementById("search-results");
  if (!panel) {
    panel = document.createElement("div");
    panel.className = "search-results";
    panel.id = "search-results";
    panel.hidden = true;
    inner.appendChild(panel);
  }

  function esc(value) {
    return String(value).replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[ch]));
  }

  function wordsOf(query) {
    return query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  }

  function textOf(item) {
    return [item.name, item.cat, item.color, item.fabric, item.fit, item.kind, item.pattern, item.list]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
  }

  function findProducts(query) {
    const words = wordsOf(query);
    if (!words.length || typeof PRODUCTS === "undefined") return [];
    const seen = new Set();
    return PRODUCTS.filter((item) => {
      if (seen.has(item.id)) return false;
      const text = textOf(item);
      if (!words.every((word) => text.includes(word))) return false;
      seen.add(item.id);
      return true;
    });
  }

  function paint() {
    const query = input.value.trim();
    if (!query || typeof PRODUCTS === "undefined") {
      panel.hidden = true;
      panel.innerHTML = "";
      return;
    }
    const items = findProducts(query).slice(0, 6);
    const all = `plp.html?q=${encodeURIComponent(query)}`;
    panel.hidden = false;
    if (!items.length) {
      panel.innerHTML = `<p class="search-empty">No products for “${esc(query)}”.</p>`;
      return;
    }
    panel.innerHTML = items.map((item) => `
      <a href="pdp.html?id=${encodeURIComponent(item.id)}&cat=${encodeURIComponent(item.list || "shirts")}">
        <img src="${esc(item.img)}" alt="" />
        <span><strong>${esc(item.name)}</strong><small>${typeof rupee === "function" ? rupee(item.price) : "₹" + item.price}</small></span>
      </a>`).join("") + `<a class="search-all" href="${all}">View all results</a>`;
  }

  function openSearch() {
    bar.hidden = false;
    input.focus();
    paint();
  }

  function closeSearch() {
    bar.hidden = true;
    input.value = "";
    panel.hidden = true;
    panel.innerHTML = "";
  }

  document.getElementById("search-btn").addEventListener("click", openSearch);
  document.getElementById("search-close").addEventListener("click", closeSearch);
  input.addEventListener("input", paint);
  bar.addEventListener("submit", (event) => {
    event.preventDefault();
    const query = input.value.trim();
    if (!query) return;
    location.href = "plp.html?q=" + encodeURIComponent(query);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeSearch();
  });

  const preset = new URLSearchParams(location.search).get("q");
  if (preset && document.getElementById("plp-grid")) input.value = preset;
})();
