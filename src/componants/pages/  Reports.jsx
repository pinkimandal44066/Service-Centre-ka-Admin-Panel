import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const Reports = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <div className="min-h-screen bg-black text-white flex relative">

      {/* overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm md:hidden"
        ></div>
      )}

      {/* SIDEBAR */}
      <aside
        className={`
          fixed md:static top-0 left-0 h-full bg-black border-r border-white/10 
          w-64 z-40 transition-transform duration-300
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
      >
        <div className="px-5 py-4 border-b border-white/10 flex justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.3em] text-white/40">Admin Panel</p>
            <h1 className="text-xl font-semibold mt-1">Reports</h1>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="text-white md:hidden">✕</button>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-2 text-sm">
          <SideItem label="Dashboard" to="/" active={pathname === "/"} />
          <SideItem label="Service Centre" to="/service-center" active={pathname.startsWith("/service-center")} />
          <SideItem label="Invoices" to="/invoices" active={pathname === "/invoices"} />
          <SideItem label="Party & Stock" to="/party-stock" active={pathname === "/party-stock"} />
          <SideItem label="Reports" to="/reports" active={pathname === "/reports"} />
          <SideItem label="Settings" to="/settings" active={pathname === "/settings"} />
        </nav>
      </aside>

      {/* MAIN AREA */}
      <div className="flex-1 flex flex-col">

        {/* TOPBAR */}
        <header className="sticky top-0 z-20 bg-black/80 backdrop-blur border-b border-white/10">
          <div className="px-4 py-3">
            <h2 className="text-xl font-semibold">Reports Module</h2>
            <p className="text-white/50 text-xs">Service, Parts, Sales, Purchase & Product Reports</p>
          </div>
        </header>

        {/* CONTENT */}
        <main className="flex-1 px-4 py-4 space-y-4">

          {/* REPORT TYPES */}
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            <ReportCard title="Service Report" items={["Daily service jobs", "Status wise report", "Engineer wise performance"]} />
            <ReportCard title="Parts Report" items={["Stock movement", "Parts usage", "Warranty details"]} />
            <ReportCard title="Sales Report" items={["Invoice wise sales", "GST breakup", "Paid / Pending"]} />
            <ReportCard title="Purchase Report" items={["Vendor wise", "Date wise purchases", "Payment summary"]} />
            <ReportCard title="Product / Parts Report" items={["Brand wise", "Model wise", "Failed products", "Top selling parts"]} />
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

const ReportCard = ({ title, items }) => (
  <div className="border border-white/20 rounded-xl p-4 text-xs bg-white/5">
    <p className="text-[11px] font-semibold mb-2">{title}</p>
    <ul className="text-white/70 list-disc list-inside space-y-1">
      {items.map(i => <li key={i}>{i}</li>)}
    </ul>
    <button className="mt-3 px-3 py-1 text-xs border border-white/40 rounded-full hover:bg-white hover:text-black">
      View Report
    </button>
  </div>
);

export default Reports;
