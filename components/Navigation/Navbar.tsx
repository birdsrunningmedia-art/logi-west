import React from "react";
import { Menu } from "lucide-react";

export default function Navbar() {
  return (
    <header className="fixed top-0 z-50 w-full px-4">
      <nav className="flex h-16 items-center justify-between">
        <img
          src="/images/logo/logi-west.svg"
          alt="Logo"
          className="h-6 w-auto"
        />

        <ul className="flex gap-4">
          <li>
            <a>Service</a>
          </li>
          <li>
            <a>Fleet</a>
          </li>
          <li>
            <a>Industries</a>
          </li>
          <li>
            <a>About Us</a>
          </li>
        </ul>

        <a
          href="#pricing"
          className="rounded-lg bg-brand-orange px-4 py-2 text-sm font-medium hover:bg-brand-orange/80 transition"
        >
          Get a quote
        </a>
      </nav>
      <nav>
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <div className="flex gap-4 items-center justify-center">
            <Menu />
            <img
              src="/images/logo/logi-west.svg"
              alt="Logo"
              className="h-6 w-auto"
            />
          </div>

          <a
            href="#pricing"
            className="rounded-lg bg-brand-orange px-4 py-2 text-sm font-medium hover:bg-brand-orange/80 transition"
          >
            Get a quote
          </a>
        </nav>
      </nav>
    </header>
  );
}
