const CONTACT_KEY = "beyoung-contact";

function readMessages() {
  try {
    return JSON.parse(localStorage.getItem(CONTACT_KEY) || "[]");
  } catch (error) {
    return [];
  }
}

const user = currentUser();
if (user) {
  document.getElementById("ct-name").value = user.name || "";
  document.getElementById("ct-email").value = user.email || "";
}

document.getElementById("contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const note = document.getElementById("ct-error");
  const phone = document.getElementById("ct-phone").value.trim();
  const message = document.getElementById("ct-msg").value.trim();
  if (!/^\d{10}$/.test(phone)) {
    note.hidden = false;
    note.textContent = "Enter a 10-digit mobile number.";
    return;
  }
  if (message.length < 8) {
    note.hidden = false;
    note.textContent = "Write a little more so we know how to help.";
    return;
  }
  note.hidden = true;
  const messages = readMessages();
  messages.push({
    name: document.getElementById("ct-name").value.trim(),
    email: document.getElementById("ct-email").value.trim().toLowerCase(),
    phone,
    topic: document.getElementById("ct-topic").value,
    order: document.getElementById("ct-order").value.trim(),
    message,
    at: new Date().toISOString()
  });
  localStorage.setItem(CONTACT_KEY, JSON.stringify(messages));
  event.currentTarget.reset();
  if (user) {
    document.getElementById("ct-name").value = user.name || "";
    document.getElementById("ct-email").value = user.email || "";
  }
  document.getElementById("ct-done").hidden = false;
});
