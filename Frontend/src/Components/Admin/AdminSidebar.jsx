import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Briefcase,
  FileText,
  Settings,
  LogOut,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";

/* ---------------- NAV CONFIG ---------------- */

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
      { label: "mode-work", to: "/admin/mode-work" },
      { label : 'Services Icons', to : '/admin/services-icons' },
      { label : 'Testimonials Icons', to : '/admin/testimonials-icons' },
      { label : 'Feedback Section', to : '/admin/feedback-section' },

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

  // {
  //   label: "Clients",
  //   icon: Users,
  //   to: "/admin/clients",
  // },

  // {
  //   label: "Settings",
  //   icon: Settings,
  //   to: "/admin/settings",
  // },
];

/* ---------------- COMPONENT ---------------- */

function AdminSidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const [openMenus, setOpenMenus] = useState({});
  const navigate = useNavigate();

  const toggleMenu = (key) => {
    setOpenMenus((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleNavigate = () => {
    setIsOpen(false);
  };

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <>
      {/* Mobile Header */}
      <div className="lg:hidden px-4 py-3 bg-white border-b shadow-sm">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 rounded-md hover:bg-gray-100"
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`fixed lg:static top-0 left-0 min-h-screen w-64 bg-white border-r shadow-lg z-40 transform transition-transform duration-300
  ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        {/* Logo */}
        <div className="hidden lg:flex flex-col items-center py-6 border-b">
          <h1 className="text-2xl font-bold text-sky-500">MindTRick</h1>
          <p className="text-xs text-gray-500">Admin Dashboard</p>
        </div>

        {/* Navigation */}
        <nav className="mt-4 flex flex-col">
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
                      size={18}
                      className={`transition-transform ${openMenus[item.label] ? "rotate-180" : ""
                        }`}
                    />
                  </button>

                  {openMenus[item.label] && (
                    <div className="ml-10 border-l border-sky-200">
                      {item.children.map((child, i) => (
                        <NavLink
                          key={i}
                          to={child.to}
                          onClick={handleNavigate}
                          className={({ isActive }) =>
                            `block px-4 py-2 text-xs ${isActive
                              ? "text-sky-500 font-semibold bg-sky-50"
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
                onClick={handleNavigate}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-6 py-3 text-sm font-medium ${isActive
                    ? "bg-sky-50 text-sky-500 border-l-4 border-sky-400"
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

        {/* Logout */}
        <div className="absolute bottom-0 w-full px-6 py-4 border-t">
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 bg-sky-500 text-white py-2 rounded-lg hover:bg-sky-600"
          >
            <LogOut size={18} />
            Log Out
          </button>
        </div>
      </aside>

      {/* Overlay */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black bg-opacity-40 z-30 lg:hidden"
        />
      )}
    </>
  );
}

export default AdminSidebar;
