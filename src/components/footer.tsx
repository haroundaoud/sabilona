"use client";

import * as feather from "feather-icons";
import { useEffect } from "react";

export default function Footer() {
  useEffect(() => {
    feather.replace();
  }, []);

  return (
    <footer
      role="contentinfo"
      aria-label="Website footer"
      className="bg-gradient-to-b from-[#002d5c] to-[#001a33] text-gray-200 py-14 font-sans border-t border-gray-700"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* ======= Top Section ======= */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Logo + Description */}
          <div className="lg:col-span-2">
            <div className="flex flex-col items-center md:items-start text-center md:text-left">
              <img
                src="/logo.png"
                alt="HandiGuide logo"
                className="logo"
                width={160}
                height={160}
              />
              <p className="text-sm text-gray-300 max-w-md mt-4 leading-relaxed">
                Empowering accessibility and inclusion through resources,
                guidance, and community support for people with disabilities.
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <nav aria-label="Quick links">
            <h2 className="text-white font-bold text-lg mb-4 border-b border-blue-400 pb-2">
              Quick Links
            </h2>
            <ul className="space-y-3 text-sm">
              {["About Us", "Our Work", "Resources", "Contact"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="hover:text-blue-300 transition flex items-center group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
                  >
                    <i
                      data-feather="chevron-right"
                      aria-hidden="true"
                      className="h-4 w-4 mr-2 group-hover:translate-x-1 transition-transform"
                    ></i>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact + Social */}
          <div>
            <h2 className="text-white font-bold text-lg mb-4 border-b border-blue-400 pb-2">
              Connect With Us
            </h2>
            <address className="space-y-4 text-sm not-italic text-gray-300">
              <div className="flex items-center">
                <i
                  data-feather="mail"
                  aria-hidden="true"
                  className="h-4 w-4 mr-3 text-blue-300"
                ></i>
                <a
                  href="mailto:info@handiguide.org"
                  className="hover:text-blue-300 focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
                >
                  info@handiguide.org
                </a>
              </div>
              <div className="flex items-center">
                <i
                  data-feather="phone"
                  aria-hidden="true"
                  className="h-4 w-4 mr-3 text-blue-300"
                ></i>
                <a
                  href="tel:+15551234567"
                  className="hover:text-blue-300 focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
                >
                  +1 (555) 123-4567
                </a>
              </div>

              {/* Social Links */}
              <div className="pt-2">
                <h3 className="text-white font-semibold text-sm mb-3">
                  Follow Us
                </h3>
                <div className="flex justify-center md:justify-start space-x-5">
                  {[
                    { icon: "facebook", label: "Follow us on Facebook" },
                    { icon: "twitter", label: "Follow us on Twitter" },
                    { icon: "instagram", label: "Follow us on Instagram" },
                    { icon: "linkedin", label: "Connect on LinkedIn" },
                  ].map(({ icon, label }) => (
                    <a
                      key={icon}
                      href="#"
                      aria-label={label}
                      className="hover:text-blue-400 transition transform hover:scale-110 focus-visible:ring-2 focus-visible:ring-blue-500 rounded-full p-1"
                    >
                      <i data-feather={icon} aria-hidden="true" className="h-5 w-5"></i>
                    </a>
                  ))}
                </div>
              </div>
            </address>
          </div>
        </div>

        {/* ======= Search + App Download ======= */}
        <div className="mt-12 border-t border-gray-700 pt-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Search bar */}
          <div className="flex flex-col items-center md:items-start w-full">
            <h2 className="text-lg font-semibold text-white mb-3">
              Search on HandiGuide
            </h2>
            <form
              role="search"
              aria-label="Website search"
              className="flex w-full max-w-md"
            >
              <label htmlFor="footer-search" className="sr-only">
                Search site
              </label>
              <input
                id="footer-search"
                type="text"
                placeholder="Rechercher..."
                className="flex-grow px-4 py-2 rounded-l-lg text-gray-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              />
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-r-lg flex items-center justify-center focus-visible:ring-2 focus-visible:ring-blue-500"
                aria-label="Search"
              >
                <i data-feather="search" aria-hidden="true" className="h-5 w-5"></i>
              </button>
            </form>
          </div>

          {/* App Download Section */}
          <div className="flex flex-col items-center md:items-end text-center md:text-right">
            <h2 className="text-lg font-semibold text-white mb-3">
              Download the mobile app
            </h2>
            <div className="flex space-x-4">
              <a
                href="#"
                aria-label="Download HandiGuide on the App Store"
                className="focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
              >
                <img
                  src="/Download_on_the_App_Store_Badge_US-UK_RGB_blk_092917.svg"
                  alt="Download on the App Store"
                  className="h-12 hover:opacity-90 transition"
                />
              </a>
              <a
                href="#"
                aria-label="Get HandiGuide on Google Play"
                className="focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
              >
                <img
                  src="/GetItOnGooglePlay_Badge_Web_color_English.png"
                  alt="Get it on Google Play"
                  className="h-12 hover:opacity-90 transition"
                />
              </a>
            </div>
          </div>
        </div>

        {/* ======= Bottom Copyright ======= */}
        <div className="border-t border-gray-700 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>© {new Date().getFullYear()} HandiGuide. All rights reserved.</p>
          <nav
            aria-label="Legal links"
            className="flex space-x-6 mt-3 md:mt-0"
          >
            <a
              href="#"
              className="hover:text-white transition focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="hover:text-white transition focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
            >
              Terms of Service
            </a>
            <a
              href="#"
              className="hover:text-white transition focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
            >
              Accessibility
            </a>
          </nav>
        </div>
      </div>

      {/* ======= Local Styles ======= */}
      <style jsx>{`
        .logo {
          height: 160px;
          width: auto;
          object-fit: contain;
          transition: transform 0.3s ease;
        }
        .logo:hover {
          transform: scale(1.05);
        }
        .sr-only {
          position: absolute;
          width: 1px;
          height: 1px;
          padding: 0;
          margin: -1px;
          overflow: hidden;
          clip: rect(0, 0, 0, 0);
          white-space: nowrap;
          border: 0;
        }
      `}</style>
    </footer>
  );
}
