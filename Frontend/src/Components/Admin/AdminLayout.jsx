import React from "react";
import { Outlet } from "react-router-dom";
import AdminSidebar from "../Admin/AdminSidebar";
import { LayoutDashboard } from "lucide-react";

function AdminLayout() {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900 flex">

      {/* Sidebar */}
      <AdminSidebar />

      {/* Main Content */}
      <main className="lg:ml-72 min-h-screen flex flex-col transition-all duration-300 w-full relative">

        {/* Mobile Top Spacing (because sidebar becomes top bar) */}
        <div className="lg:hidden h-16 w-full bg-white border-b border-gray-100 z-10 sticky top-0" />

        <div className="flex-1 px-4 sm:px-6 lg:px-10 py-8 lg:py-10 max-w-[1600px] w-full mx-auto flex flex-col">

          {/* Page Header */}
          <div className="mb-8 lg:mb-10 flex flex-col gap-2 relative z-0">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-50/80 text-indigo-700 text-sm font-semibold w-fit mb-1 border border-indigo-100/50 shadow-sm">
              <LayoutDashboard size={16} />
              <span>Control Panel</span>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 mt-1">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-sky-500 to-indigo-500">MindTrick</span> Admin
            </h1>
            <p className="text-slate-500 text-base md:text-lg max-w-2xl mt-2 leading-relaxed">
              Manage your mental health platform, monitor engagement, and control user settings from a unified command center.
            </p>
          </div>

          {/* Content Area - Changed from a forced card to a wrapper so child components can define their own structure */}
          <div className="w-full flex-1">
            <Outlet />
          </div>

        </div>
      </main>

      {/* Decorative background element */}
      <div className="fixed top-0 right-0 -z-10 w-[800px] h-[800px] bg-indigo-50/40 rounded-full blur-3xl opacity-50 transform translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
    </div>
  );
}

export default AdminLayout;