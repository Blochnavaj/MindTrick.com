 import React, { useState } from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const closeMenu = () => {
    setOpen(false);
  };

  return (
    <nav className="w-full  text-black top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">

        {/* Logo */}
        <h1 className="text-2xl font-bold text-sky-400">
          MindTRick
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8 font-medium">
          <li>
            <NavLink to="/" className="hover:text-sky-400">
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/services" className="hover:text-sky-400">
              Services
            </NavLink>
          </li>
          <li>
            <NavLink to="/psychologist" className="hover:text-sky-400">
              Psychologist
            </NavLink>
          </li>
          <li>
            <NavLink to="/about-us" className="hover:text-sky-400">
              About
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact" className="hover:text-sky-400">
              Contact
            </NavLink>
          </li>

          {/* Admin Panel Added */}
          <li>
            <NavLink to="/admin" className="hover:text-sky-400">
              Admin Panel...
            </NavLink>
          </li>
        </ul>

        {/* Desktop Call Button */}
        <a
          href="tel:xxxxxxxxxx"
          className="hidden md:inline-block bg-sky-400 text-slate-900 px-4 py-2 rounded-lg font-semibold hover:bg-sky-500 transition"
        >
          📞 7383034778
        </a>

        {/* Hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden focus:outline-none"
        >
          <div className="space-y-1">
            <span className="block w-6 h-0.5 bg-black"></span>
            <span className="block w-6 h-0.5 bg-black"></span>
            <span className="block w-6 h-0.5 bg-black"></span>
          </div>
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-[#ECECEC]">
          <ul className="flex flex-col items-center gap-6 py-6 font-medium">
            <li>
              <NavLink to="/" onClick={closeMenu} className="hover:text-sky-400">
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/services" onClick={closeMenu} className="hover:text-sky-400">
                Services
              </NavLink>
            </li>
            <li>
              <NavLink to="/psychologist" onClick={closeMenu} className="hover:text-sky-400">
                Psychologist
              </NavLink>
            </li>
            <li>
              <NavLink to="/about-us" onClick={closeMenu} className="hover:text-sky-400">
                About
              </NavLink>
            </li>
            <li>
              <NavLink to="/contact" onClick={closeMenu} className="hover:text-sky-400">
                Contact
              </NavLink>
            </li>

            {/* Admin Panel Added */}
            <li>
              <NavLink to="/admin" onClick={closeMenu} className="hover:text-sky-400">
                Admin Panel...
              </NavLink>
            </li>

            <a
              href="tel:xxxxxxxxxx"
              onClick={closeMenu}
              className="bg-sky-400 text-slate-900 px-5 py-2 rounded-lg font-semibold hover:bg-sky-500 transition"
            >
              📞 7383034778
            </a>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
