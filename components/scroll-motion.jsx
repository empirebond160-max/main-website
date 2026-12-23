"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function ScrollMotion() {
  const pathname = usePathname();

  useEffect(() => {
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-revealed", "");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -5% 0px" },
    );

    const elements = document.querySelectorAll("main .rv, main .steps");
    for (const element of elements) {
      if (element.getBoundingClientRect().top < window.innerHeight * 0.95) {
        element.setAttribute("data-revealed", "");
      } else {
        element.setAttribute("data-reveal", "");
        observer.observe(element);
      }
    }

    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    const closeMenu = (event) => {
      const menu = document.querySelector(".mobile-menu[open]");
      if (!menu) return;
      if (event.type === "keydown") {
        if (event.key !== "Escape") return;
        menu.querySelector("summary")?.focus();
      } else if (menu.contains(event.target) && !event.target.closest("a")) {
        return;
      }
      menu.open = false;
    };
    document.addEventListener("click", closeMenu);
    document.addEventListener("keydown", closeMenu);
    return () => {
      document.removeEventListener("click", closeMenu);
      document.removeEventListener("keydown", closeMenu);
    };
  }, []);

  return null;
}
