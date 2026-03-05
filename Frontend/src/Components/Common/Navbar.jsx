 import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { loginWithGoogle, logoutUser } from "../../services/authService";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [logo, setLogo] = useState("");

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

  // Fetch Logo
  useEffect(() => {
    const fetchLogo = async () => {
      try {
        const res = await fetch(
          `${import.meta.env.VITE_API_BASE_URL}/api/site/logo`
        );
        const data = await res.json();
        if (data?.logo) {
          setLogo(data.logo);
        }
      } catch (error) {
        console.error("Error fetching logo:", error);
      }
    };

    fetchLogo();
  }, []);

  const navLinkClass = ({ isActive }) =>
    `transition ${
      isActive
        ? "text-sky-500 font-semibold"
        : "text-slate-700 hover:text-sky-400"
    }`;

  return (
    <>
      {/* Main Navbar */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-lg border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">

          {/* Logo */}
          <img
            className="h-10 w-auto"
            src={logo}
            alt="MindTRick Logo"
          />

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-8 font-medium">
            <li><NavLink to="/" className={navLinkClass}>Home</NavLink></li>
            <li><NavLink to="/services" className={navLinkClass}>Services</NavLink></li>
            <li><NavLink to="/psychologist" className={navLinkClass}>Psychologist</NavLink></li>
            <li><NavLink to="/about-us" className={navLinkClass}>About</NavLink></li>
            <li><NavLink to="/contact" className={navLinkClass}>Contact</NavLink></li>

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
                  Welcome, {user.email.split("@")[0]}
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
            onClick={() => setOpen(true)}
            className="md:hidden text-2xl"
          >
            ☰
          </button>
        </div>
      </nav>

      {/* Overlay */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/40 z-40"
        ></div>
      )}

      {/* Mobile Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full w-72 bg-white shadow-xl z-50 transform transition-transform duration-300 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Sidebar Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b">
          <img
            src={logo}
            alt="Logo"
            className="h-8"
          />
          <button
            onClick={() => setOpen(false)}
            className="text-xl"
          >
            ✕
          </button>
        </div>

        {/* Sidebar Links */}
        <ul className="flex flex-col gap-6 p-6 font-medium">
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

          <div className="border-t pt-6">
            {user ? (
              <button
                onClick={handleLogout}
                className="w-full py-2 bg-red-500 text-white rounded-lg"
              >
                Logout
              </button>
            ) : (
              <button
                onClick={handleLogin}
                className="w-full py-2 bg-indigo-600 text-white rounded-lg"
              >
                Login / Register
              </button>
            )}
          </div>
        </ul>
      </div>
    </>
  );
};

export default Navbar;