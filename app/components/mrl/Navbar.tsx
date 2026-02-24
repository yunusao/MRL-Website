"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { X, Menu } from "lucide-react";

const NAV = [
  { label: "Register", href: "/register" },
  { label: "Schedule", href: "/schedule" },
  { label: "Standings", href: "/standings" },
  { label: "Leaders", href: "/leaders" },
  { label: "Playoffs", href: "/playoffs" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  // close on ESC
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // lock scroll when menu open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-[color:var(--mrl-border)] bg-black/70 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-3">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/logo.svg"
              alt="Mamba Rec League"
              width={34}
              height={34}
              className="h-8 w-8"
              priority
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-6 md:flex">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-xs font-black text-white/75 hover:text-white transition"
              >
                {item.label.toUpperCase()}
              </Link>
            ))}
            <Link
              href="/register"
              className="rounded-full bg-[color:var(--mrl-gold)] px-4 py-2 text-xs font-black text-black hover:opacity-90 transition"
            >
              REGISTER
            </Link>
          </nav>

          {/* Mobile hamburger */}
          <button
            onClick={() => setOpen(true)}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[color:var(--mrl-border)] bg-black/40 text-white"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Mobile overlay + drawer */}
      <div
        className={`fixed inset-0 z-[60] md:hidden ${
          open ? "pointer-events-auto" : "pointer-events-none"
        }`}
        aria-hidden={!open}
      >
        {/* overlay */}
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-black/70 transition-opacity ${
            open ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* drawer */}
        <div
          className={`absolute right-0 top-0 h-full w-[86%] max-w-sm border-l border-[color:var(--mrl-border)] bg-[color:var(--mrl-panel)] p-5 transition-transform ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Image
                src="/logo.svg"
                alt="Mamba Rec League"
                width={34}
                height={34}
                className="h-8 w-8"
              />
              <div className="text-xs font-black tracking-[0.28em] text-white/70">
                MENU
              </div>
            </div>

            <button
              onClick={() => setOpen(false)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[color:var(--mrl-border)] bg-black/40 text-white"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-6 space-y-2">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-xl border border-[color:var(--mrl-border)] bg-black/30 px-4 py-3 text-sm font-black text-white/90 hover:border-[color:var(--mrl-gold)]/50 transition"
              >
                {item.label.toUpperCase()}
                <span className="text-[color:var(--mrl-goldSoft)]">→</span>
              </Link>
            ))}
          </div>

          <Link
            href="/register"
            onClick={() => setOpen(false)}
            className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-[color:var(--mrl-gold)] px-5 py-3 text-sm font-black text-black hover:opacity-90 transition"
          >
            REGISTER NOW
          </Link>

          <div className="mt-6 text-xs text-white/50">
            © {new Date().getFullYear()} MAMBA REC LEAGUE
          </div>
        </div>
      </div>
    </>
  );
}