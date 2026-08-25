"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const handleLogoClick = () => {
    setOpen(false);

    if (pathname === "/") {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-[#352A40]/10 bg-[#F5F0E8]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 md:px-10">
        <Link
          href="/"
          onClick={handleLogoClick}
          className="relative z-20 font-serif text-3xl tracking-tight transition-opacity hover:opacity-60"
        >
          VÉRDE
        </Link>

        {/* DESKTOP */}
        <div className="hidden items-center gap-10 text-sm md:flex">
          <a
            href="#story"
            className="transition-opacity hover:opacity-50"
          >
            Our Story
          </a>

          <a
            href="#collection"
            className="transition-opacity hover:opacity-50"
          >
            Collection
          </a>

          <a
            href="/order"
            className="rounded-full border border-[#352A40] px-5 py-2 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#352A40] hover:text-[#F5F0E8]"
          >
            Order
          </a>

          <a
            href="#contact"
            className="transition-opacity hover:opacity-50"
          >
            Contact
          </a>
        </div>

        {/* MOBILE BUTTON */}
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="relative z-20 flex h-10 w-10 items-center justify-center md:hidden"
        >
          <span className="text-xl">
            {open ? "×" : "☰"}
          </span>
        </button>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`absolute left-0 top-20 w-full overflow-hidden bg-[#F5F0E8] transition-all duration-500 md:hidden ${
          open
            ? "max-h-96 border-b border-[#352A40]/10"
            : "max-h-0"
        }`}
      >
        <div className="flex flex-col px-6 py-8">
          <a
            href="#story"
            onClick={() => setOpen(false)}
            className="border-b border-[#352A40]/10 py-5 font-serif text-3xl"
          >
            Our Story
          </a>

          <a
            href="#collection"
            onClick={() => setOpen(false)}
            className="border-b border-[#352A40]/10 py-5 font-serif text-3xl"
          >
            Collection
          </a>

          <a
            href="/order"
            onClick={() => setOpen(false)}
            className="border-b border-[#352A40]/10 py-5 font-serif text-3xl"
          >
            Order
          </a>

          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="border-b border-[#352A40]/10 py-5 font-serif text-3xl"
          >
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}