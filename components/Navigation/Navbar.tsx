"use client";

import React, { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 z-50 w-full bg-brand-white text-brand-blue shadow-sm">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        {/* Logo */}
        <img
          src="/images/logo/logi-west.svg"
          alt="Logo"
          className="h-6 w-auto"
        />

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 font-medium text-[14px]">
          <li><a href="/services">Service</a></li>
          <li><a href="/fleets">Fleet</a></li>
          <li><a href="/industries">Industries</a></li>
          <li><a href="/about-us">About Us</a></li>
        </ul>

        {/* Desktop CTA */}
        <a
          href="#pricing"
          className="hidden md:inline-block rounded-lg bg-brand-blue px-4 py-2 text-sm font-medium text-white hover:bg-brand-blue/80 transition"
        >
          Get a quote
        </a>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white border-t">
          <ul className="flex flex-col gap-4 p-4 font-medium">
            <li><a href="/services">Service</a></li>
            <li><a href="/fleets">Fleet</a></li>
            <li><a href="/industries">Industries</a></li>
            <li><a href="/about-us">About Us</a></li>
          </ul>

          <div className="p-4 pt-0">
            <a
              href="#pricing"
              className="block w-full text-center rounded-lg bg-brand-blue px-4 py-2 text-sm font-medium text-white hover:bg-brand-blue/80 transition"
            >
              Get a quote
            </a>
          </div>
        </div>
      )}
    </header>
  );
}