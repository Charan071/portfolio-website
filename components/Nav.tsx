"use client";

import { useState, useEffect } from "react";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className="fixed top-5 left-1/2 -translate-x-1/2 z-50 w-max">
      <div
        className={`flex items-center gap-8 border px-6 py-3 transition-all duration-300 font-mono ${
          scrolled
            ? "border-[#2A2A2A] bg-black/95 backdrop-blur-md"
            : "border-[#1A1A1A] bg-black/70 backdrop-blur-sm"
        }`}
      >
        <span className="text-xs tracking-[0.3em] text-[#EDEDED] uppercase">
          CN
        </span>
        <div className="w-px h-4 bg-[#1A1A1A]" />
        <div className="flex items-center gap-6 text-xs text-[#666] uppercase tracking-[0.2em]">
          <a
            href="#systems"
            className="hover:text-[#EDEDED] transition-colors duration-200"
          >
            Systems
          </a>
          <a
            href="#services"
            className="hover:text-[#EDEDED] transition-colors duration-200"
          >
            Services
          </a>
          <a
            href="#about"
            className="hover:text-[#EDEDED] transition-colors duration-200"
          >
            About
          </a>
          <a
            href="#contact"
            className="hover:text-[#EDEDED] transition-colors duration-200"
          >
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}
