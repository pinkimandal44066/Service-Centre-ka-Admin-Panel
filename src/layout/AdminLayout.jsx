import React, { useState } from "react";
import { Outlet, NavLink } from "react-router-dom";

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-black text-white flex relative">

      {/* MOBILE OVERLAY */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`fixed md:static top-0 left-0 h-full bg-black border-r border-white/10 
        w-64 z-40 transform transition-transform duration-300
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}
      >
        <div className="px-5 py-4 border-b border-white/10 flex justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-white/40">
              Service Centre
            </p>
            <h1 className="text-xl font-semibold mt-1">Admin Panel</h1>
          </div>
          <button
            className="md:hidden text-white"
            onClick={() => setSidebarOpen(false)}
          >
            ✕
          </button>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-2 text-sm overflow-y-auto">
          <SideItem to="/admin/dashboard" label="Dashboard" />
          <SideItem to="/admin/admin-masters" label="Admin (Masters)" />
          <SideItem to="/admin/invoices" label="Invoices" />
          <SideItem to="/admin/party-stock" label="Party & Stock" />
          <SideItem to="/admin/reports" label="Reports" />
        </nav>

        <div className="px-4 py-3 border-t border-white/10 text-[11px] text-white/50">
          <p className="font-medium">Logged in as</p>
          <p>Admin User</p>
        </div>
      </aside>

      {/* MAIN AREA */}
      <div className="flex-1 flex flex-col">
        {/* TOP BAR */}
        <header className="sticky top-0 z-20 border-b border-white/10 bg-black/80 backdrop-blur">
          <div className="px-4 lg:px-6 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                className="md:hidden text-white text-xl"
                onClick={() => setSidebarOpen(true)}
              >
                ☰
              </button>
              <div>
                <p className="text-[10px] uppercase tracking-[0.3em] text-white/40">
                  Overview
                </p>
                <h2 className="text-lg md:text-xl font-semibold">
                  Service Centre Summary
                </h2>
              </div>
            </div>

            <div className="flex items-center gap-3 text-xs">
              <button className="border border-white/30 rounded-full px-3 py-1.5 hover:bg-white hover:text-black transition hidden sm:block">
                + New Invoice
              </button>
              <div className="h-8 w-8 rounded-full border border-white/50 flex items-center justify-center text-[11px]">
                AD
              </div>
            </div>
          </div>
        </header>

        {/* PAGE CONTENT YAHAN AAYEGA */}
        <main className="flex-1 overflow-y-auto px-3 sm:px-4 lg:px-6 py-4 space-y-4">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

const SideItem = ({ to, label }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `block w-full text-left px-3 py-2 rounded-xl text-[13px] transition ${
        isActive
          ? "bg-white text-black"
          : "text-white/70 hover:bg-white/10"
      }`
    }
  >
    {label}
  </NavLink>
);

export default AdminLayout;
