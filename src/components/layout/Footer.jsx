import React from "react";

const Footer = () => {
  return (
    <footer className="border-t border-white/10 py-10">

      <div className="container-custom flex flex-col md:flex-row items-center justify-between gap-6">

        {/* LOGO */}
        <div>

          <h2 className="text-2xl font-bold">
            Design<span className="text-purple-500">Lab</span>
          </h2>

        </div>

        {/* LINKS */}
        <div className="flex items-center gap-8 text-white/60 text-sm">

          <a href="#" className="hover:text-purple-400 transition">
            Home
          </a>

          <a href="#" className="hover:text-purple-400 transition">
            Services
          </a>

          <a href="#" className="hover:text-purple-400 transition">
            Portfolio
          </a>

          <a href="#" className="hover:text-purple-400 transition">
            Contact
          </a>

        </div>

        {/* COPYRIGHT */}
        <p className="text-white/40 text-sm">
          © 2026 DesignLab. All rights reserved.
        </p>

      </div>

    </footer>
  );
};

export default Footer;