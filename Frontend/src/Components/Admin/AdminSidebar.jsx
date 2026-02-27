 import React, { useState, useEffect } from "react";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Briefcase,
  FileText,
  LogOut,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";

const navLinks = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    to: "/admin",
  },
  {
    label: "Website Content",
    icon: FileText,
    children: [
      { label: "Change Logo", to: "/admin/logo" },
      { label: "Mode Work", to: "/admin/mode-work" },
      { label: "Services Icons", to: "/admin/services-icons" },
      { label: "Testimonials Icons", to: "/admin/testimonials-icons" },
      { label: "Feedback Section", to: "/admin/feedback-section" },
      { label: "Add FAQ", to: "/admin/faq-add" },
    ],
  },
  {
    label: "Page Content",
    icon: FileText,
    children: [
      { label: "About Page", to: "/admin/website/about" },
      { label: "Contact Page", to: "/admin/website/contact" },
      { label: "Services Page", to: "/admin/website/services" },
      { label: "Doctor Details", to: "/admin/website/psychologists" },
    ],
  },
  {
    label: "Psychologists",
    icon: Briefcase,
    to: "/admin/psychologists",
  },
];

function AdminSidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const [openMenus, setOpenMenus] = useState({});
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const toggleMenu = (key) => {
    setOpenMenus((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <>
      {/* Mobile Top Bar */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-white shadow-sm px-4 py-3 flex items-center justify-between">
        <h1 className="font-semibold text-sky-600">MindTRick Admin</h1>
        <button onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/40 z-40 transition-opacity lg:hidden ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setIsOpen(false)}
      />

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 z-50 h-screen w-72 bg-white shadow-lg
          transform transition-transform duration-300
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0
        `}
      >
        {/* Desktop Logo */}
        <div className="hidden lg:flex flex-col items-center py-6 border-b">
          <h1 className="text-xl font-bold text-sky-600">MindTRick</h1>
          <span className="text-xs text-gray-500">Admin Panel</span>
        </div>

        {/* Mobile spacing */}
        <div className="lg:hidden h-16" />

        {/* Main Container */}
        <div className="flex flex-col  ">

          {/* Scrollable Nav */}
          <nav className="mt-4 flex-1 overflow-y-auto">
            {navLinks.map((item, index) => {
              const Icon = item.icon;

              if (item.children) {
                return (
                  <div key={index}>
                    <button
                      onClick={() => toggleMenu(item.label)}
                      className="w-full flex items-center justify-between px-6 py-3 text-sm font-medium text-gray-700 hover:bg-gray-100"
                    >
                      <div className="flex items-center gap-3">
                        <Icon size={20} />
                        {item.label}
                      </div>
                      <ChevronDown
                        size={16}
                        className={`transition-transform ${
                          openMenus[item.label] ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {openMenus[item.label] && (
                      <div className="ml-10 border-l border-gray-200">
                        {item.children.map((child, i) => (
                          <NavLink
                            key={i}
                            to={child.to}
                            className={({ isActive }) =>
                              `block px-4 py-2 text-sm ${
                                isActive
                                  ? "text-sky-600 font-medium bg-sky-50"
                                  : "text-gray-600 hover:bg-gray-100"
                              }`
                            }
                          >
                            {child.label}
                          </NavLink>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <NavLink
                  key={index}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-6 py-3 text-sm font-medium ${
                      isActive
                        ? "bg-sky-50 text-sky-600 border-l-4 border-sky-500"
                        : "text-gray-700 hover:bg-gray-100"
                    }`
                  }
                >
                  <Icon size={20} />
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          {/* Logout Section */}
          <div className="px-6 py-4 border-t mt-auto">
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 bg-sky-600 hover:bg-sky-700 text-white py-2 rounded-lg transition"
            >
              <LogOut size={18} />
              Log Out
            </button>
          </div>

        </div>
      </aside>
    </>
  );
}

export default AdminSidebar;