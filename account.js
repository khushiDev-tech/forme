const USER_KEY = "beyoung-user";
const USERS_KEY = "beyoung-users";

function readUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
  } catch (error) {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function currentUser() {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY) || "null");
  } catch (error) {
    return null;
  }
}

function setCurrentUser(user) {
  localStorage.setItem(USER_KEY, JSON.stringify({ name: user.name, email: user.email }));
}

function paintAccount() {
  const box = document.querySelector(".topbar-auth");
  if (!box) return;
  const user = currentUser();
  if (!user) {
    box.innerHTML = '<a href="signin.html">Login</a><span aria-hidden="true">|</span><a href="signup.html">Signup</a>';
    return;
  }
  const first = user.name.split(" ")[0];
  box.innerHTML = `<span>Hi, ${first}</span><span aria-hidden="true">|</span><button type="button" id="logout">Logout</button>`;
  document.getElementById("logout").addEventListener("click", () => {
    localStorage.removeItem(USER_KEY);
    location.href = "index.html";
  });
}

paintAccount();
