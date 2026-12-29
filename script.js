const button = document.getElementById("theme");

function setTheme(dark) {
  document.body.classList.toggle("dark", dark);

  if (button) {
    button.textContent = dark ? "Light mode" : "Dark mode";
    button.setAttribute("aria-pressed", String(dark));
  }
}

setTheme(localStorage.getItem("theme") === "dark");

if (button) {
  button.addEventListener("click", function () {
    const dark = !document.body.classList.contains("dark");
    setTheme(dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  });
}

document.querySelectorAll("nav a").forEach(function (link) {
  if (link.getAttribute("href") ===
      (location.pathname.split("/").pop() || "index.html")) {
    link.setAttribute("aria-current", "page");
  }
});