"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { site } from "@/lib/content";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#ownership", label: "How I work" },
  { href: "/#experience", label: "Experience" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

function ThemeButton() {
  const [dark, setDark] = useState(false);
  useEffect(() => setDark(document.documentElement.dataset.theme === "dark"), []);

  const toggle = () => {
    const next = dark ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
    setDark(!dark);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      className="grid h-11 w-11 place-items-center rounded-md hover:bg-panel"
    >
      {dark ? <Sun size={19} /> : <Moon size={19} />}
    </button>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ground">
      <div className="wrap flex h-[68px] items-center justify-between gap-4">
        <Link href="/" className="text-lg font-bold tracking-tight" onClick={() => setOpen(false)}>
          Naresh Purohit
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="py-2 font-medium text-soft hover:text-ink">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-1 sm:gap-2">
          <ThemeButton />
          <a href={site.cv} download className="btn-solid hidden !min-h-[44px] sm:inline-flex">
            Download CV
          </a>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-md hover:bg-panel lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Main" className="border-t border-line lg:hidden">
          <div className="wrap flex flex-col py-3">
            {links.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-3 text-lg font-medium">
                {l.label}
              </Link>
            ))}
            <a href={site.cv} download className="btn-solid my-3 sm:hidden">
              Download CV
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
