// Mobile navigation hydration. The static HTML already renders a working
// no-JS nav; this script enhances the hamburger button on small screens.
import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";

function MobileNavController() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const drawer = document.getElementById("site-mobile-drawer");
    if (!drawer) return;
    drawer.hidden = !open;
    drawer.setAttribute("aria-hidden", String(!open));
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 820) setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const onClick = () => setOpen((v) => !v);

  return (
    <button
      type="button"
      className="nav-burger"
      aria-controls="site-mobile-drawer"
      aria-expanded={open ? "true" : "false"}
      aria-label={open ? "Close menu" : "Open menu"}
      onClick={onClick}
    >
      <span className="nav-burger-bar" data-bar="1" />
      <span className="nav-burger-bar" data-bar="2" />
      <span className="nav-burger-bar" data-bar="3" />
    </button>
  );
}

function boot() {
  const mount = document.getElementById("site-nav-mount");
  if (!mount) return;
  // Replace the static fallback hamburger with the React-controlled version.
  mount.innerHTML = "";
  createRoot(mount).render(<MobileNavController />);

  // Close drawer when any link inside is clicked.
  const drawer = document.getElementById("site-mobile-drawer");
  if (drawer) {
    drawer.addEventListener("click", (e) => {
      const target = e.target;
      if (target && target.tagName === "A") {
        drawer.hidden = true;
        drawer.setAttribute("aria-hidden", "true");
        const btn = document.querySelector(".nav-burger");
        if (btn) btn.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      }
    });
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot);
} else {
  boot();
}
