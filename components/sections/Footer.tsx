import React from "react";
import { Share2, Globe, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-brand-blue text-brand-white">
      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Block 1 */}
          <div className="space-y-5">
            <img
              src="/images/logo/logo-white.svg"
              alt="LogiWest Logo"
              className="h-7 w-auto"
            />

            <p className="text-sm leading-relaxed text-neutral-400">
              {`Headquartered in Warri, we are Nigeria's most reliable logistics
              and supply chain partner delivering world-class freight,
              haulage, and distribution solutions.`}
            </p>

            <div className="flex gap-4">
              <a
                href="#"
                className="p-2 rounded-md bg-brand-blue hover:bg-brand-blue/80 transition"
              >
                <Share2 size={18} />
              </a>

              <a
                href="#"
                className="p-2 rounded-md bg-brand-blue hover:bg-brand-blue/80 transition"
              >
                <Globe size={18} />
              </a>
            </div>
          </div>

          {/* Block 2 */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>

            <ul className="space-y-3 text-sm">
              <li>
                <a className="hover:text-white transition" href="#">
                  About Company
                </a>
              </li>
              <li>
                <a className="hover:text-white transition" href="#">
                  Our Services
                </a>
              </li>
              <li>
                <a className="hover:text-white transition" href="#">
                  Safety Policy
                </a>
              </li>
              <li>
                <a className="hover:text-white transition" href="#">
                  Career Portal
                </a>
              </li>
            </ul>
          </div>

          {/* Block 3 */}
          <div>
            <h3 className="text-white font-semibold mb-4">Services</h3>

            <ul className="space-y-3 text-sm">
              <li>
                <a className="hover:text-white transition" href="#">
                  Ocean Freight
                </a>
              </li>
              <li>
                <a className="hover:text-white transition" href="#">
                  Heavy Haulage
                </a>
              </li>
              <li>
                <a className="hover:text-white transition" href="#">
                  Cold Chain
                </a>
              </li>
              <li>
                <a className="hover:text-white transition" href="#">
                  Project Logistics
                </a>
              </li>
            </ul>
          </div>

          {/* Block 4 */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact Us</h3>

            <ul className="space-y-4 text-sm">
              <li>
                <a
                  href="#"
                  className="flex items-start gap-3 hover:text-white transition"
                >
                  <MapPin size={18} className="mt-1 shrink-0" />
                  <span>21 Warri Sapele Rd, Warri GRA, Nigeria</span>
                </a>
              </li>

              <li>
                <a
                  href="tel:+23480056449378"
                  className="flex items-center gap-3 hover:text-white transition"
                >
                  <Phone size={18} />
                  <span>+234 800 LOGI WEST</span>
                </a>
              </li>

              <li>
                <a
                  href="mailto:info@logiwest.ng"
                  className="flex items-center gap-3 hover:text-white transition"
                >
                  <Mail size={18} />
                  <span>info@logiwest.ng</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-brand-white">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row gap-4 md:items-center md:justify-between text-sm text-neutral-400">
          <p>© 2026 LogiWest Limited. All rights reserved.</p>

          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
