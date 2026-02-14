 import React from "react";
import { Outlet } from "react-router-dom";
import AdminSidebar from "../Admin/AdminSidebar";

function AdminLayout() {
  return (
    <div className="flex bg-gradient-to-br from-gray-50 to-gray-100 text-gray-900 min-h-screen">
      {/* Sidebar */}
      <AdminSidebar />

      {/* Main Content */}
      <main className="flex-1 p-4 sm:p-8 overflow-auto">
        {/* Header */}
        <div className="mb-8 mt-4 lg:mt-0">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                <span className="text-sky-400">MindTRick</span> Admin Dashboard
              </h1>
              <p className="text-gray-600 mt-1">Manage your mental health platform</p>
            </div>
          </div>
        </div>

        {/* Content Container */}
        <div className="bg-white shadow-lg rounded-2xl p-4 sm:p-8 min-h-[70vh] w-full border border-gray-100">
          {/* Dynamic page content */}
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default AdminLayout;