"use client";

import { Heart, Menu, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Close menu with ESC key for accessibility
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === "Escape" && menuOpen) {
      setMenuOpen(false);
    }
  }, [menuOpen]);

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  const navItems = [
    { name: "Home", href: "#home" },
    { name: "About Us", href: "#about" },
    { name: "Our Work", href: "#work" },
    { name: "News", href: "#news" },
    { name: "Resources", href: "#resources" },
    { name: "Get Involved", href: "#involved" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="relative font-sans bg-gray-50 text-gray-800">
      {/* ✅ Semantic nav landmark */}
      <nav
        className="bg-white bg-opacity-90 backdrop-blur-md shadow-md sticky top-0 z-40"
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-24">
            {/* ✅ Logo with accessible alt */}
            <div className="flex-shrink-0 flex items-center">
              <a href="#home" aria-label="Go to homepage">
                <Image
                  src="/logo.png"
                  alt="HandiGuide logo"
                  width={180}
                  height={180}
                  className={`site-logo ${mounted ? "mounted" : ""}`}
                  priority
                />
              </a>
            </div>

            {/* ✅ Desktop navigation */}
            <ul className="hidden sm:flex sm:space-x-8" role="menubar">
              {navItems.map((item) => (
                <li key={item.name} role="none">
                  <a
                    href={item.href}
                    role="menuitem"
                    className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium nav-link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                      item.name === "Home"
                        ? "border-blue-500 text-gray-900"
                        : "border-transparent text-gray-600 hover:text-blue-600 hover:border-blue-500 transition-colors"
                    }`}
                  >
                    {item.name}
                  </a>
                </li>
              ))}

              {/* ✅ Accessible Donate button */}
              <li role="none">
                <a
                  href="#donate"
                  role="menuitem"
                  className="hidden sm:inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-[#003366] hover:bg-[#004080] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#002244] transition-colors"
                  aria-label="Donate to support accessibility programs"
                >
                  <Heart className="mr-2 h-4 w-4" aria-hidden="true" />
                  Donate
                </a>
              </li>
            </ul>

            {/* ✅ Mobile menu button */}
            <div className="flex items-center sm:hidden">
              <button
                type="button"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                className="inline-flex items-center justify-center p-2 rounded-full bg-blue-100 text-blue-600 hover:bg-blue-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 transition-colors"
                onClick={() => setMenuOpen(!menuOpen)}
              >
                {menuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
              </button>
            </div>
          </div>
        </div>

        {/* ✅ Mobile Menu with ARIA attributes */}
        {menuOpen && (
          <div
            id="mobile-menu"
            className="sm:hidden px-2 pt-2 pb-4 space-y-1 bg-white bg-opacity-95 shadow-md"
            role="menu"
            aria-label="Mobile navigation"
          >
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                role="menuitem"
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 transition-colors"
              >
                {item.name}
              </a>
            ))}

            <a
              href="#donate"
              role="menuitem"
              className="flex items-center px-3 py-2 rounded-md text-base font-medium text-white bg-[#003366] hover:bg-[#004080] focus-visible:ring-2 focus-visible:ring-blue-400 transition-colors"
              aria-label="Donate to support accessibility programs"
            >
              <Heart className="mr-2 h-4 w-4" aria-hidden="true" />
              Donate
            </a>
          </div>
        )}
      </nav>

      {/* ✅ Style adjustments */}
      <style jsx>{`
        .site-logo {
          object-fit: contain;
        }
        .site-logo.mounted {
          transition: transform 0.3s ease;
        }
        .site-logo:hover {
          transform: scale(1.05);
        }
        .nav-link:hover {
          border-bottom-width: 2px;
        }
        @media (max-width: 768px) {
          .site-logo {
            width: 120px;
            height: auto;
          }
        }
      `}</style>
    </header>
  );
}
