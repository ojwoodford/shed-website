document.addEventListener("DOMContentLoaded", () => {
  // When viewing built files directly from disk (file://), resolve directory links (./, ../, ./gallery/) to index.html
  if (window.location.protocol === "file:") {
    document.querySelectorAll("a[href]").forEach((link) => {
      const href = link.getAttribute("href");
      if (!href || /^(https?:|mailto:|tel:|#)/i.test(href)) return;
      const [pathPart, hashPart] = href.split("#");
      if (pathPart.endsWith("/")) {
        link.setAttribute("href", `${pathPart}index.html${hashPart ? "#" + hashPart : ""}`);
      }
    });
  }

  const toggle = document.getElementById("nav-toggle");
  const nav = document.getElementById("site-nav");

  if (!toggle || !nav) return;

  function setMenuOpen(open) {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
  }

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    setMenuOpen(!isOpen);
  });

  // Close mobile menu when a navigation link is clicked
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      setMenuOpen(false);
    });
  });

  // Close mobile menu on Escape key
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setMenuOpen(false);
      toggle.focus();
    }
  });

  // Reset mobile menu state if viewport resizes to desktop width
  window.addEventListener("resize", () => {
    if (window.innerWidth >= 920 && toggle.getAttribute("aria-expanded") === "true") {
      setMenuOpen(false);
    }
  });
});
