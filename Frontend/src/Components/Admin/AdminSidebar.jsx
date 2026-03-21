import React, { useState, useEffect } from "react";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Briefcase,
  Layers,
  FileText,
  LogOut,
  Menu,
  X,
  ChevronDown,
  Settings,
  Image as ImageIcon
} from "lucide-react";

const navLinks = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    to: "/admin",
  },
  {
    label: "Website Content",
    icon: Layers,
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
      {
        label: "About Page",
        children: [
          { label: "Our Mission", to: "/admin/website/about/mission" },
          { label: "Seminar", to: "/admin/website/about/seminar" },
          { label: "Gallery", to: "/admin/website/about/gallery" },
        ],
      },
      // { label: "Contact Page", to: "/admin/website/contact" },
      { label: "Services Page", to: "/admin/website/services" },
      { label: "Doctor Profile", to: "/admin/website/psychologists" },
    ],
  },
  {
    label: "Website Settings",
    icon: Settings,
    to: "/admin/website-setting",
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

  const renderMenu = (items, parentKey = "") => {
    return items.map((item, index) => {
      const key = parentKey + item.label + index;
      const Icon = item.icon;

      if (item.children && !item.to) {
        return (
          <div key={key} className="mb-1">
            <button
              onClick={() => toggleMenu(key)}
              className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 rounded-xl transition-colors group"
            >
              <div className="flex items-center gap-3">
                {Icon && <Icon className="w-5 h-5 text-gray-400 group-hover:text-indigo-500 transition-colors" />}
                {item.label}
              </div>

              <ChevronDown
                className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${
                  openMenus[key] ? "rotate-180" : ""
                }`}
              />
            </button>

            <div className={`overflow-hidden transition-all duration-300 ease-in-out ${openMenus[key] ? 'max-h-96 opacity-100 mt-1' : 'max-h-0 opacity-0'}`}>
              <div className="ml-4 pl-4 border-l-2 border-indigo-100 space-y-1 py-1">
                {renderMenu(item.children, key)}
              </div>
            </div>
          </div>
        );
      }

      return (
        <NavLink
          key={key}
          to={item.to}
          className={({ isActive }) =>
            `block px-4 py-2.5 text-sm font-medium rounded-xl transition-colors ${
              isActive
                ? "text-indigo-700 bg-indigo-50 shadow-sm ring-1 ring-indigo-100"
                : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
            }`
          }
        >
          {item.label}
        </NavLink>
      );
    });
  };

  return (
    <>
      {/* Mobile Top Bar */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-white shadow-sm border-b border-gray-100 px-4 py-3 flex items-center justify-between backdrop-blur-md bg-white/90">
        <h1 className="font-bold text-lg text-indigo-600 tracking-tight">MindTRick</h1>
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 -mr-2 text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-gray-900/50 backdrop-blur-sm z-40 transition-opacity lg:hidden ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setIsOpen(false)}
      />

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 z-50 h-[100dvh] w-72 bg-white shadow-xl ring-1 ring-gray-900/5
          transform transition-transform duration-300 ease-in-out flex flex-col
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0
        `}
      >
        {/* Desktop Logo */}
        <div className="hidden lg:flex flex-col items-center py-8 border-b border-gray-100 bg-gradient-to-b from-gray-50/50 to-white">
          <h1 className="text-2xl font-black text-indigo-600 tracking-tight">MindTRick</h1>
          <span className="text-xs font-medium text-gray-500 uppercase tracking-widest mt-1">Admin Panel</span>
        </div>

        <div className="lg:hidden h-16" />

        <div className="flex-1 flex flex-col overflow-hidden">
          <nav className="flex-1 overflow-y-auto p-4 custom-scrollbar space-y-1">
            {renderMenu(navLinks)}
          </nav>

          {/* Logout */}
          <div className="p-4 border-t border-gray-100 bg-gray-50/50 mt-auto">
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 bg-white border border-gray-200 hover:border-red-200 hover:bg-red-50 text-gray-700 hover:text-red-600 py-2.5 rounded-xl transition-all shadow-sm font-medium group"
            >
              <LogOut className="w-5 h-5 text-gray-400 group-hover:text-red-500 transition-colors" />
              Sign Out
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}

export default AdminSidebar;