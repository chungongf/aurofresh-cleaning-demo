"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV_LINKS, PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";

function normalizePath(pathname: string) {
  if (!pathname.endsWith("/")) return `${pathname}/`;
  return pathname;
}

export function Header() {
  const pathname = normalizePath(usePathname() || "/");
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex min-h-11 items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-mint text-sm font-bold text-white">
            AF
          </span>
          <span className="leading-tight">
            <span className="block font-heading text-base font-semibold text-navy">
              Aurofresh Cleaning
            </span>
            <span className="block text-xs text-body">Orlando, FL</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`inline-flex min-h-11 items-center rounded-full px-3 text-sm font-medium transition ${
                  active
                    ? "bg-cloud text-mint-dark"
                    : "text-navy hover:bg-cloud hover:text-mint-dark"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={PHONE_TEL}
            className="hidden min-h-11 items-center rounded-full bg-mint px-4 text-sm font-semibold text-white transition hover:bg-mint-dark sm:inline-flex"
          >
            {PHONE_DISPLAY}
          </a>
          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-slate-200 text-navy lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span aria-hidden="true" className="text-lg leading-none">
              {open ? "×" : "☰"}
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          className="border-t border-slate-200 bg-white px-4 py-3 lg:hidden"
          aria-label="Mobile"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="inline-flex min-h-12 items-center rounded-2xl px-3 text-base font-medium text-navy hover:bg-cloud"
              >
                {link.label}
              </Link>
            ))}
            <a
              href={PHONE_TEL}
              className="mt-2 inline-flex min-h-12 items-center justify-center rounded-full bg-mint px-4 text-sm font-semibold text-white"
            >
              Call {PHONE_DISPLAY}
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
