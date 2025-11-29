import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const Settings = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <div className="min-h-screen bg-black text-white flex relative">

      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm md:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* SIDEBAR */}
      <aside
        className={`fixed md:static top-0 left-0 h-full bg-black border-r border-white/10 w-64 z-40 transition-transform ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div className="px-5 py-4 border-b border-white/10 flex justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.3em] text-white/40">Admin Panel</p>
            <h1 className="text-xl font-semibold mt-1">Settings</h1>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="text-white md:hidden">✕</button>
        </div>

        <nav className="px-3 py-4 space-y-2 text-sm">
          <SideItem label="Dashboard" to="/" active={pathname === "/"} />
          <SideItem label="Service Centre" to="/service-center" active={pathname.startsWith("/service-center")} />
          <SideItem label="Invoices" to="/invoices" active={pathname === "/invoices"} />
          <SideItem label="Party & Stock" to="/party-stock" active={pathname === "/party-stock"} />
          <SideItem label="Reports" to="/reports" active={pathname === "/reports"} />
          <SideItem label="Settings" to="/settings" active={pathname === "/settings"} />
        </nav>
      </aside>

      {/* MAIN */}
      <div className="flex-1 flex flex-col">

        {/* TOPBAR */}
        <header className="sticky top-0 z-20 bg-black/80 backdrop-blur border-b border-white/10 px-4 py-3">
          <h2 className="text-xl font-semibold">Admin Settings</h2>
        </header>

        {/* CONTENT */}
        <main className="flex-1 px-4 py-4 space-y-4">

          {/* PROFILE */}
          <section className="border border-white/10 rounded-xl bg-white/5 p-4 text-xs">
            <h3 className="text-sm font-semibold mb-3">Profile Settings</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <Input label="Admin Name" />
              <Input label="Email" />
              <Input label="Phone" />
              <Input label="Change Password" />
            </div>
          </section>

          {/* CENTRE SETTINGS */}
          <section className="border border-white/10 rounded-xl bg-white/5 p-4 text-xs">
            <h3 className="text-sm font-semibold mb-3">Service Centre Details</h3>
            <Input label="Company Name" />
            <Input label="GST Number" />
            <Input label="Address" />
            <Input label="Invoice Footer Text" />
          </section>

          {/* NOTIFICATIONS */}
          <section className="border border-white/10 rounded-xl bg-white/5 p-4 text-xs">
            <h3 className="text-sm font-semibold mb-3">Notifications</h3>
            <Toggle label="Send SMS / WhatsApp" enabled />
            <Toggle label="Low Stock Alerts" />
            <Toggle label="Invoice Email to Client" enabled />
          </section>

          {/* PREFERENCES */}
          <section className="border border-white/10 rounded-xl bg-white/5 p-4 text-xs">
            <h3 className="text-sm font-semibold mb-3">Preferences</h3>
            <Toggle label="Dark Mode" enabled />
            <Toggle label="Auto Generate Invoice No." enabled />
            <Toggle label="Show GST" enabled />
            <Toggle label="Allow Discount" />
          </section>

        </main>
      </div>
    </div>
  );
};

const SideItem = ({ label, to, active }) => (
  <Link
    to={to}
    className={`block px-3 py-2 rounded-xl text-[13px] transition ${
      active ? "bg-white text-black" : "text-white/60 hover:bg-white/10"
    }`}
  >
    {label}
  </Link>
);

const Input = ({ label }) => (
  <div className="mb-2">
    <label className="block mb-1 text-white/70">{label}</label>
    <input className="w-full bg-black border border-white/30 rounded-xl px-3 py-2 text-xs" />
  </div>
);

const Toggle = ({ label, enabled }) => (
  <div className="flex items-center justify-between border border-white/20 rounded-xl px-3 py-2 mb-2">
    <span>{label}</span>
    <div
      className={`w-10 h-5 rounded-full flex items-center px-1 ${
        enabled ? "bg-white" : "bg-white/20"
      }`}
    >
      <div
        className={`h-4 w-4 rounded-full bg-black transform transition ${
          enabled ? "translate-x-4" : "translate-x-0"
        }`}
      ></div>
    </div>
  </div>
);

export default Settings;
