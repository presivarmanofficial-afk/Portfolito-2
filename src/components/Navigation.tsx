"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navigation, portfolio } from "../data/portfolio";

export function Navigation() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 12);
      const marker = window.scrollY + Math.min(window.innerHeight * 0.35, 260);
      let current = "home";
      for (const item of navigation) {
        const section = document.getElementById(item.id);
        if (section && section.offsetTop <= marker) current = item.id;
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) current = "contact";
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);

  return <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
    <div className="header-inner shell">
      <a className="brand" href="#home" onClick={() => setOpen(false)} aria-label="Sangeetha K. home">
        <span className="brand-mark" aria-hidden="true">S<span>K</span></span>
        <span>{portfolio.name}</span>
      </a>
      <button className="menu-button" aria-expanded={open} aria-controls="main-nav" aria-label={open ? "Close navigation" : "Open navigation"} onClick={() => setOpen(!open)}>
        {open ? <X size={22}/> : <Menu size={22}/>}
      </button>
      <nav id="main-nav" aria-label="Main navigation" className={open ? "nav-links open" : "nav-links"}>
        {navigation.map(item => <a key={item.id} href={`#${item.id}`} aria-current={active === item.id ? "location" : undefined} onClick={() => setOpen(false)}>{item.label}</a>)}
      </nav>
    </div>
  </header>;
}
