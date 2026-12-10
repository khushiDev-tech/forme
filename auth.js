const tabIn = document.getElementById("tab-in");
const tabUp = document.getElementById("tab-up");
const panelIn = document.getElementById("panel-in");
const panelUp = document.getElementById("panel-up");

function authFile(mode) {
  return mode === "up" ? "signup.html" : "signin.html";
}

function pageFor(mode) {
  const file = authFile(mode);
  const next = new URLSearchParams(location.search).get("next");
  if (next !== "checkout.html") return file;
  return file + "?next=checkout.html";
}

function goAfterAuth() {
  const next = new URLSearchParams(location.search).get("next");
  location.href = next === "checkout.html" ? "checkout.html" : "index.html";
}

function modeFromLocation() {
  const path = location.pathname.toLowerCase();
  if (path.endsWith("signup.html")) return "up";
  const mode = new URLSearchParams(location.search).get("mode");
  if (mode === "signup" || mode === "up") return "up";
  return "in";
}

function showMode(mode, updateUrl) {
  const signup = mode === "up";
  panelIn.hidden = signup;
  panelUp.hidden = !signup;
  tabIn.classList.toggle("is-active", !signup);
  tabUp.classList.toggle("is-active", signup);
  tabIn.setAttribute("aria-selected", String(!signup));
  tabUp.setAttribute("aria-selected", String(signup));
  document.title = (signup ? "Sign up" : "Sign in") + " — FORME.";
  if (updateUrl && !location.pathname.toLowerCase().endsWith(authFile(mode))) {
    history.pushState({ mode }, "", pageFor(mode));
  }
}

tabIn.addEventListener("click", () => showMode("in", true));
tabUp.addEventListener("click", () => showMode("up", true));
window.addEventListener("popstate", () => showMode(modeFromLocation(), false));
showMode(modeFromLocation(), false);

if (new URLSearchParams(location.search).get("next") === "checkout.html") {
  document.querySelectorAll(".auth-lead").forEach((lead) => {
    lead.textContent = "Sign in or sign up to place your order.";
  });
}

function showError(id, message) {
  const note = document.getElementById(id);
  note.hidden = !message;
  note.textContent = message || "";
}

panelIn.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = document.getElementById("in-email").value.trim().toLowerCase();
  const password = document.getElementById("in-pass").value;
  const user = readUsers().find((item) => item.email === email && item.password === password);
  if (!user) {
    showError("in-error", "Email or password does not match. Sign up if you are new.");
    return;
  }
  setCurrentUser(user);
  goAfterAuth();
});

panelUp.addEventListener("submit", (event) => {
  event.preventDefault();
  const first = document.getElementById("up-first").value.trim();
  const last = document.getElementById("up-last").value.trim();
  const dob = document.getElementById("up-dob").value;
  const email = document.getElementById("up-email").value.trim().toLowerCase();
  const pincode = document.getElementById("up-pin").value.trim();
  const password = document.getElementById("up-pass").value;
  const born = new Date(dob + "T00:00:00");
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (Number.isNaN(born.getTime()) || born > today) {
    showError("up-error", "Enter a valid date of birth.");
    return;
  }
  if (!/^\d{6}$/.test(pincode)) {
    showError("up-error", "Enter a 6-digit pincode.");
    return;
  }
  const users = readUsers();
  if (users.some((item) => item.email === email)) {
    showError("up-error", "This email is already registered. Sign in instead.");
    return;
  }
  const user = { id: newUserId(), name: first + " " + last, first, last, dob, email, pincode, password };
  users.push(user);
  saveUsers(users);
  setCurrentUser(user);
  goAfterAuth();
});
