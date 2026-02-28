"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Phone, MessageCircle } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 h-16 flex justify-between items-center">

        {/* Logo */}
        <Link
          href="/"
          className="text-xl md:text-2xl font-bold text-orange-600"
          onClick={closeMenu}
        >
          Brijdash Sastri
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-6 font-medium">
  {[
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Bhagwat Katha", href: "/bhagwat-katha" },
    { name: "Bhajan Sandhya", href: "/bhajan-sandhya" },
    { name: "Music Classes", href: "/music-classes" },
    { name: "Contact", href: "/contact" },
  ].map((link) => (
    <Link
      key={link.name}
      href={link.href}
      className="relative group transition duration-300"
    >
      <span className="group-hover:text-orange-600 transition duration-300">
        {link.name}
      </span>

      {/* Animated underline */}
      <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-orange-500 transition-all duration-300 group-hover:w-full"></span>
    </Link>
  ))}

  {/* Call Button */}
  <a
    href="tel:9752952327"
    className="bg-orange-500 hover:bg-orange-600 hover:shadow-lg hover:scale-105 transition-all duration-300 text-white px-4 py-2 rounded-lg flex items-center gap-2"
  >
    <Phone size={18} /> Call
  </a>

  {/* WhatsApp Button */}
  <a
    href="https://wa.me/919752952327"
    target="_blank"
    rel="noopener noreferrer"
    className="bg-green-500 hover:bg-green-600 hover:shadow-lg hover:scale-105 transition-all duration-300 text-white px-4 py-2 rounded-lg flex items-center gap-2"
  >
    <MessageCircle size={18} /> WhatsApp
  </a>
</nav>

        {/* Mobile Right Side */}
        <div className="md:hidden flex items-center gap-4">
          <a href="tel:9752952327">
            <Phone className="text-orange-600" size={22} />
          </a>
          <button onClick={() => setOpen(!open)}>
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden bg-white shadow-lg transition-all duration-300 overflow-hidden ${
          open ? "max-h-[500px] py-6 px-6" : "max-h-0"
        }`}
      >
        <div className="flex flex-col gap-4 text-base font-medium">
          <Link href="/" onClick={closeMenu}>Home</Link>
          <Link href="/about" onClick={closeMenu}>About</Link>
          <Link href="/bhagwat-katha" onClick={closeMenu}>Bhagwat Katha</Link>
          <Link href="/bhajan-sandhya" onClick={closeMenu}>Bhajan Sandhya</Link>
          <Link href="/music-classes" onClick={closeMenu}>Music Classes</Link>
          <Link href="/contact" onClick={closeMenu}>Contact</Link>

          <a
            href="https://wa.me/919752952327"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-500 text-white text-center py-3 rounded-lg mt-3"
          >
            WhatsApp करें
          </a>
        </div>
      </div>
    </header>
  );
}