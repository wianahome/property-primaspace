"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "/", label: "Beranda" },
  { href: "/properti", label: "Properti" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-brand-50/60 bg-sand-50/90 backdrop-blur">
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between gap-6 px-6 py-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-900 text-white shadow-[var(--shadow-soft)]">
            PS
          </div>
          <div className="leading-tight">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-900">
              Property
            </p>
            <p className="text-lg font-semibold text-slate-900">PrimaSpace</p>
          </div>
        </Link>

        <div className="hidden items-center gap-8 text-sm font-medium text-slate-700 md:flex">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition hover:text-brand-900"
            >
              {item.label}
            </Link>
          ))}
          <a
            href="https://wa.me/6281234567890"
            className="rounded-full bg-brand-900 px-5 py-2 text-sm font-semibold text-white shadow-[var(--shadow-soft)] transition hover:-translate-y-0.5"
          >
            Konsultasi WhatsApp
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-50 text-brand-900 md:hidden"
          aria-label="Buka menu"
          aria-expanded={open}
        >
          <span className="text-xl">{open ? "✕" : "☰"}</span>
        </button>
      </nav>

      {open ? (
        <div className="border-t border-brand-50 bg-sand-50 px-6 pb-6 md:hidden">
          <div className="flex flex-col gap-4 pt-4 text-sm font-medium text-slate-700">
            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition hover:text-brand-900"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <a
              href="https://wa.me/6281234567890"
              className="rounded-full bg-brand-900 px-4 py-2 text-center text-sm font-semibold text-white"
              onClick={() => setOpen(false)}
            >
              Konsultasi WhatsApp
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
