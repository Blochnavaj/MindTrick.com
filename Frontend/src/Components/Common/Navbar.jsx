 import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { loginWithGoogle, logoutUser } from "../../services/authService";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogin = async () => {
    try {
      const loggedInUser = await loginWithGoogle();
      setUser(loggedInUser);
    } catch (err) {
      console.error("Login failed", err);
    }
  };

  const handleLogout = async () => {
    await logoutUser();
    setUser(null);
  };

  const navLinkClass = ({ isActive }) =>
    `relative transition ${
      isActive
        ? "text-sky-500 font-semibold after:absolute after:-bottom-1 after:left-0 after:w-full after:h-0.5 after:bg-sky-400"
        : "text-slate-700 hover:text-sky-400"
    }`;

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">

        {/* Logo */}
        <h1 className="text-2xl font-extrabold text-sky-500 tracking-wide">
          MindTRick
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8 font-medium">
          <li><NavLink to="/" className={navLinkClass}>Home</NavLink></li>
          <li><NavLink to="/services" className={navLinkClass}>Services</NavLink></li>
          <li><NavLink to="/psychologist" className={navLinkClass}>Psychologist</NavLink></li>
          <li><NavLink to="/about-us" className={navLinkClass}>About</NavLink></li>
          <li><NavLink to="/contact" className={navLinkClass}>Contact</NavLink></li>

          {/* ADMIN BUTTON */}
          {user?.role === "admin" && (
            <li>
              <NavLink to="/admin" className={navLinkClass}>
                Admin
              </NavLink>
            </li>
          )}
        </ul>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-4">
          {user ? (
            <>
              <span className="text-sm text-slate-600">
             welcome, {user.email.split("@")[0]}
              </span>
              <button
                onClick={handleLogout}
                className="px-6 py-2 border border-red-500 text-red-500 rounded-full hover:bg-red-50 transition"
              >
                Logout
              </button>
            </>
          ) : (
            <button
              onClick={handleLogin}
              className="px-6 py-2 border border-indigo-600 text-indigo-600 rounded-full hover:bg-indigo-50 transition"
            >
              Login / Register
            </button>
          )}
        </div>

        {/* Hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden"
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white border-t">
          <ul className="flex flex-col items-center gap-6 py-6">
            <NavLink to="/" onClick={() => setOpen(false)}>Home</NavLink>
            <NavLink to="/services" onClick={() => setOpen(false)}>Services</NavLink>
            <NavLink to="/psychologist" onClick={() => setOpen(false)}>Psychologist</NavLink>
            <NavLink to="/about-us" onClick={() => setOpen(false)}>About</NavLink>
            <NavLink to="/contact" onClick={() => setOpen(false)}>Contact</NavLink>

            {user?.role === "admin" && (
              <NavLink to="/admin" onClick={() => setOpen(false)}>
                Admin
              </NavLink>
            )}

            {user ? (
              <button
                onClick={handleLogout}
                className="text-red-500"
              >
                Logout
              </button>
            ) : (
              <button
                onClick={handleLogin}
                className="text-indigo-600"
              >
                Login / Register
              </button>
            )}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
