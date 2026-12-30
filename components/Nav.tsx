"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, Menu, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import clsx from "clsx";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/work", label: "Work" },
  { href: "/projects", label: "Projects" },
  { href: "/design-team", label: "Design Team" },
];

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDivElement>(null);

  // Close without leaving the page, and put keyboard focus back on the button.
  const dismiss = useCallback(() => {
    setOpen(false);
    openButton.current?.focus();
  }, []);

  // Close the mobile menu when the route changes
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Lock body scroll while mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // While open: focus the close button, close on Escape, keep Tab inside the menu.
  useEffect(() => {
    if (!open) return;
    closeButton.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        dismiss();
        return;
      }
      if (e.key !== "Tab") return;
      const items = dialog.current?.querySelectorAll<HTMLElement>("a[href], button");
      if (!items?.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    // The menu only exists below the md breakpoint, so close it if the screen widens.
    const wide = window.matchMedia("(min-width: 768px)");
    const onWide = () => {
      if (wide.matches) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open, dismiss]);

  return (
    <>
      <header className="sticky top-0 z-40 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-5">
          <Link
            href="/"
            className="group inline-flex items-baseline gap-2 font-mono text-sm tracking-tight"
            aria-label="Lukas Fleury, Home"
          >
            <span className="text-ink">lukas fleury</span>
            <span className="hidden text-ink-subtle transition group-hover:text-accent sm:inline">
              /mech·eng
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden items-center gap-3 md:flex">
            <nav
              aria-label="Primary"
              className="flex items-center gap-1 rounded-full border border-white/5 bg-white/[0.03] px-1 py-1 text-sm"
            >
              {links.map((l) => {
                const active =
                  l.href === "/"
                    ? pathname === "/"
                    : pathname?.startsWith(l.href);
                return (
                  <Link
                    key={l.href}
                    href={l.href}
                    className={clsx(
                      "rounded-full px-3 py-1.5 transition",
                      active
                        ? "bg-white/10 text-ink"
                        : "text-ink-muted hover:text-ink"
                    )}
                  >
                    {l.label}
                  </Link>
                );
              })}
            </nav>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-4 py-1.5 text-sm text-accent transition hover:border-accent/70 hover:bg-accent/15"
            >
              <FileText className="h-3.5 w-3.5" />
              Resume
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            ref={openButton}
            type="button"
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen(true)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-ink transition hover:border-white/25 md:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Mobile menu overlay — sibling of header so `fixed` really fixes to the viewport */}
      {open ? (
        <div
          ref={dialog}
          className="fixed inset-0 z-[60] bg-[#0d0d10] md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          {/* Tapping any empty space in the menu closes it */}
          <div
            className="flex h-full flex-col overflow-y-auto pb-8"
            onClick={(e) => {
              if (!(e.target as HTMLElement).closest("a, button")) dismiss();
            }}
          >
            <div className="flex justify-end px-6 py-5">
              <button
                ref={closeButton}
                type="button"
                aria-label="Close menu"
                onClick={dismiss}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-ink transition hover:border-white/25"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav
              aria-label="Mobile"
              className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-6"
            >
              {links.map((l, i) => {
                const active =
                  l.href === "/"
                    ? pathname === "/"
                    : pathname?.startsWith(l.href);
                return (
                  <Link
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    style={{ animationDelay: `${i * 40}ms` }}
                    className={clsx(
                      "fade-up group flex items-center justify-between rounded-2xl border px-5 py-4 text-lg transition",
                      active
                        ? "border-white/20 bg-white/[0.08] text-ink"
                        : "border-white/10 bg-white/[0.03] text-ink-muted hover:border-white/25 hover:text-ink"
                    )}
                  >
                    <span>{l.label}</span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-subtle">
                      §{String(i).padStart(2, "0")}
                    </span>
                  </Link>
                );
              })}

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="fade-up mt-4 inline-flex items-center justify-between rounded-2xl border border-accent/40 bg-accent/10 px-5 py-4 text-lg text-accent transition hover:border-accent/70 hover:bg-accent/15"
                style={{ animationDelay: `${links.length * 40}ms` }}
              >
                <span className="inline-flex items-center gap-2">
                  <FileText className="h-4 w-4" />
                  Resume
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent/70">
                  pdf
                </span>
              </a>
            </nav>
          </div>
        </div>
      ) : null}
    </>
  );
}
