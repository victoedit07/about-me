/* ---------- APPLY THEME EARLY ---------- */
(function () {
  const theme = localStorage.getItem("theme");
  if (theme === "light") {
    document.documentElement.classList.add("light");
    document.body.classList.add("light");
  }
})();

document.addEventListener("DOMContentLoaded", () => {
  loadNavbar();
});

/* ---------- NAVBAR ---------- */
function loadNavbar() {
  fetch("components/navbar.html")
    .then(res => res.text())
    .then(html => {
      document.getElementById("navbar").innerHTML = html;
      setActiveLink();
      setupThemeToggle();
      enableTransitions();
      hidePreloader();
    });
}

/* ---------- PRELOADER ---------- */
function hidePreloader() {
  const preloader = document.getElementById("preloader");
  if (!preloader) return;

  setTimeout(() => {
    preloader.classList.add("hide");
  }, 300); // short & premium
}

/* ---------- ACTIVE LINK ---------- */
function setActiveLink() {
  const current = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach(link => {
    if (link.getAttribute("href") === current) {
      link.classList.add("active");
    }
  });
}

/* ---------- PAGE TRANSITIONS ---------- */
function enableTransitions() {
  const page = document.querySelector(".page");
  if (!page) return;

  document.querySelectorAll("a[data-link]").forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      const target = link.getAttribute("href");

      page.classList.add("fade-out");

      setTimeout(() => {
        window.location.href = target;
      }, 250);
    });
  });
}

/* ---------- THEME TOGGLE ---------- */
function setupThemeToggle() {
  const btn = document.getElementById("theme-toggle");
  if (!btn) return;

  btn.addEventListener("click", () => {
    document.body.classList.toggle("light");
    document.documentElement.classList.toggle("light");

    localStorage.setItem(
      "theme",
      document.body.classList.contains("light") ? "light" : "dark"
    );
  });
}
