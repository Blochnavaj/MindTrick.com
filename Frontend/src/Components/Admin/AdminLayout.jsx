 import React from "react";
import { Outlet } from "react-router-dom";
import AdminSidebar from "../Admin/AdminSidebar";

function AdminLayout() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">

      {/* Sidebar */}
      <AdminSidebar />

      {/* Main Content */}
      <main className="lg:ml-72 min-h-screen flex flex-col transition-all duration-300">

        {/* Mobile Top Spacing (because sidebar becomes top bar) */}
        <div className="lg:hidden h-16" />

        <div className="flex-1 px-4 sm:px-6 lg:px-10 py-6 max-w-screen-2xl mx-auto w-full">

          {/* Page Header */}
          <div className="mb-6 lg:mb-10">
            <h1 className="text-2xl md:text-3xl xl:text-4xl font-bold tracking-tight">
              <span className="text-sky-500">MindTRick</span> Admin Dashboard
            </h1>
            <p className="text-gray-600 mt-2 text-sm md:text-base">
              Manage your mental health platform
            </p>
          </div>

          {/* Content Card */}
          <div className="bg-white rounded-xl lg:rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-6 lg:p-8 min-h-[70vh]">
            <Outlet />
          </div>

        </div>
      </main>
    </div>
  );
}

export default AdminLayout;