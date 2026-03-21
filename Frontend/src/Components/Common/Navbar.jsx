import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { loginWithGoogle, logoutUser } from "../../services/authService";
import { LogIn, LogOut, Menu, X, ShieldCheck } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [logo, setLogo] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }

    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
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
    `relative py-2 text-sm font-medium transition-colors ${
      isActive
        ? "text-indigo-600"
        : "text-gray-600 hover:text-indigo-600"
    } after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-0.5 after:bg-indigo-600 after:transform after:scale-x-0 after:origin-left after:transition-transform hover:after:scale-x-100 ${isActive ? 'after:scale-x-100' : ''}`;

  return (
    <>
      {/* Main Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
        ? "bg-white/80 backdrop-blur-lg shadow-sm py-3" 
        : "bg-white py-5"
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          
          {/* Logo */}
          <NavLink to="/" className="flex items-center gap-2 z-50 relative">
            {logo ? (
              <img
                className="h-10 w-auto hover:opacity-90 transition-opacity"
                src={logo}
                alt="MindTRick Logo"
              />
            ) : (
              <span className="text-2xl font-black text-indigo-700 tracking-tight">MindTRick<span className="text-pink-500">.</span></span>
            )}
          </NavLink>

          {/* Desktop Menu */}
          <ul className="hidden lg:flex items-center gap-10">
            <li><NavLink to="/" className={navLinkClass}>Home</NavLink></li>
            <li><NavLink to="/services" className={navLinkClass}>Services</NavLink></li>
            <li><NavLink to="/psychologist" className={navLinkClass}>Psychologists</NavLink></li>
            <li><NavLink to="/about-us" className={navLinkClass}>About</NavLink></li>
            <li><NavLink to="/contact" className={navLinkClass}>Contact</NavLink></li>
          </ul>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-5">
            {user?.role === "admin" && (
              <NavLink to="/admin" className="flex items-center gap-2 text-sm font-medium text-amber-700 hover:text-amber-800 bg-amber-50 hover:bg-amber-100 px-4 py-2 rounded-full transition-colors">
                <ShieldCheck className="w-4 h-4" /> Admin Panel
              </NavLink>
            )}

            {user ? (
              <div className="flex items-center gap-4">
                <div className="flex flex-col items-end">
                  <span className="text-xs text-gray-400 font-medium uppercase tracking-wider">Welcome</span>
                  <span className="text-sm text-gray-700 font-semibold">{user.email.split("@")[0]}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-5 py-2.5 bg-gray-50 border border-gray-200 text-gray-700 rounded-full hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-all font-medium text-sm"
                >
                  <LogOut className="w-4 h-4" /> Logout
                </button>
              </div>
            ) : (
              <button
                onClick={handleLogin}
                className="flex items-center gap-2 px-6 py-2.5 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 hover:shadow-md hover:-translate-y-0.5 transition-all font-medium text-sm"
              >
                <LogIn className="w-4 h-4" /> Login / Register
              </button>
            )}
          </div>

          {/* Hamburger (Mobile) */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden text-gray-700 p-2 hover:bg-gray-100 rounded-full transition-colors z-50 relative"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-40 lg:hidden transition-opacity duration-300 ${
          open ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setOpen(false)}
      />

      {/* Mobile Sidebar */}
      <div
        className={`fixed top-0 right-0 h-[100dvh] w-[80%] max-w-sm bg-white shadow-2xl z-40 transform transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] lg:hidden flex flex-col pt-24 pb-6 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex-1 overflow-y-auto px-6">
          <ul className="flex flex-col gap-2">
            {[
              { to: "/", label: "Home" },
              { to: "/services", label: "Services" },
              { to: "/psychologist", label: "Psychologists" },
              { to: "/about-us", label: "About" },
              { to: "/contact", label: "Contact" },
            ].map((link) => (
               <li key={link.to}>
                <NavLink 
                  to={link.to} 
                  onClick={() => setOpen(false)}
                  className={({ isActive }) => 
                    `block py-4 px-4 rounded-2xl font-medium text-lg transition-colors ${
                      isActive ? "bg-indigo-50 text-indigo-600" : "text-gray-700 hover:bg-gray-50"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
               </li>
            ))}

            {user?.role === "admin" && (
              <li className="mt-4">
                <NavLink 
                  to="/admin" 
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 py-4 px-4 rounded-2xl font-medium text-lg bg-amber-50 text-amber-700"
                >
                  <ShieldCheck className="w-6 h-6" /> Admin Dashboard
                </NavLink>
              </li>
            )}
          </ul>
        </div>

        <div className="px-6 mt-auto pt-6 border-t border-gray-100">
          {user ? (
            <div className="bg-gray-50 p-4 rounded-2xl flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Signed In As</p>
                <p className="font-medium text-gray-900 truncate max-w-[120px]">{user.email.split("@")[0]}</p>
              </div>
              <button
                onClick={() => { handleLogout(); setOpen(false); }}
                className="p-3 bg-white border border-gray-200 text-red-500 rounded-xl hover:bg-red-50 transition-colors"
                title="Logout"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => { handleLogin(); setOpen(false); }}
              className="w-full flex items-center justify-center gap-2 py-4 bg-indigo-600 text-white font-semibold rounded-2xl active:bg-indigo-700 transition"
            >
              <LogIn className="w-5 h-5" /> Login to your account
            </button>
          )}
        </div>
      </div>
    </>
  );
};

export default Navbar;