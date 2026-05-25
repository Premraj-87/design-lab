/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="w-full fixed top-0 left-0 z-50 border-b border-white/10 backdrop-blur-lg bg-black/30">

        <div className="container-custom h-20 flex items-center justify-between">

          {/* LOGO */}
          <div>
            <h1 className="text-2xl font-bold tracking-wide">
              Design
              <span className="text-purple-500">Lab</span>
            </h1>
          </div>

          {/* DESKTOP NAV */}
          <nav className="hidden md:flex items-center gap-10 text-sm font-medium text-white/80">

            <a
              href="#"
              className="hover:text-purple-400 transition"
            >
              Home
            </a>

            <a
              href="#"
              className="hover:text-purple-400 transition"
            >
              Services
            </a>

            <a
              href="#"
              className="hover:text-purple-400 transition"
            >
              Work
            </a>

            <a
              href="#"
              className="hover:text-purple-400 transition"
            >
              Pricing
            </a>

            <a
              href="#"
              className="hover:text-purple-400 transition"
            >
              Contact
            </a>

          </nav>

          {/* RIGHT SIDE */}
          <div className="flex items-center gap-4">

            {/* CTA BUTTON */}
            <button className="hidden md:block bg-purple-600 hover:bg-purple-700 transition px-6 py-3 rounded-full text-sm font-medium shadow-[0_0_40px_rgba(168,85,247,0.35)]">

              Let's Talk

            </button>

            {/* MOBILE MENU BUTTON */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden"
            >

              {menuOpen ? (
                <X size={28} />
              ) : (
                <Menu size={28} />
              )}

            </button>

          </div>

        </div>

        {/* MOBILE MENU */}
        {
          menuOpen && (
            <div className="md:hidden border-t border-white/10 bg-black/95 backdrop-blur-xl">

              <div className="container-custom flex flex-col py-8 gap-6 text-white/80">

                <a
                  href="#"
                  className="hover:text-purple-400 transition"
                >
                  Home
                </a>

                <a
                  href="#"
                  className="hover:text-purple-400 transition"
                >
                  Services
                </a>

                <a
                  href="#"
                  className="hover:text-purple-400 transition"
                >
                  Work
                </a>

                <a
                  href="#"
                  className="hover:text-purple-400 transition"
                >
                  Pricing
                </a>

                <a
                  href="#"
                  className="hover:text-purple-400 transition"
                >
                  Contact
                </a>

                {/* MOBILE CTA */}
                <button className="bg-purple-600 hover:bg-purple-700 transition py-4 rounded-full font-medium">

                  Let's Talk

                </button>

              </div>

            </div>
          )
        }

      </header>
    </>
  );
};

export default Navbar;