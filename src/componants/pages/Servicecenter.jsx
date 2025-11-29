import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const ServiceCenter = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { pathname } = useLocation();

  return (
<div className="min-h-screen bg-black text-white flex relative overflow-x-hidden  grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3
">


      {/* BACKDROP FOR MOBILE */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 md:hidden"
        ></div>
      )}

      {/* SIDEBAR */}
      <aside
        className={`
          fixed md:static top-0 left-0 h-full bg-black border-r border-white/10 
          w-64 z-40 transform transition-transform duration-300
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
      >
        <div className="px-5 py-4 border-b border-white/10 flex justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-white/40">
              Service Centre
            </p>
            <h1 className="text-xl font-semibold mt-1">Admin Panel</h1>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="md:hidden text-white"
          >
            ✕
          </button>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-2 text-sm overflow-y-auto">
          <SideItem label="Dashboard" to="/" active={pathname === "/"} />
          <SideItem label="Service Centre" to="/service-center" active={pathname.startsWith("/service-center")} />
          <SideItem label="Invoices" to="/invoices" active={pathname === "/invoices"} />
          <SideItem label="Party & Stock" to="/party-stock" active={pathname === "/party-stock"} />
          <SideItem label="Reports" to="/reports" active={pathname === "/reports"} />
          <SideItem label="Settings" to="/settings" active={pathname === "/settings"} />
        </nav>

        <div className="px-4 py-3 border-t border-white/10 text-[11px] text-white/50">
          <p className="font-medium">Logged in as</p>
          <p>Admin User</p>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <div className="flex-1 flex flex-col">

        {/* HEADER */}
        <header className="sticky top-0 z-20 border-b border-white/10 bg-black/80 backdrop-blur">
          <div className="px-3 sm:px-4 md:px-6 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSidebarOpen(true)}
                className="md:hidden text-white text-xl"
              >
                ☰
              </button>
              <div>
                <p className="text-[10px] uppercase tracking-[0.3em] text-white/40">
                  Service Centre
                </p>
                <h2 className="text-base sm:text-lg md:text-xl font-semibold">
                  Admin Masters & Jobs
                </h2>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-3 text-xs">
              <button className="border border-white/30 rounded-full px-3 py-1.5 hover:bg-white hover:text-black transition hidden sm:block">
                + New Job
              </button>
              <div className="h-8 w-8 rounded-full border border-white/50 flex items-center justify-center text-[11px]">
                AD
              </div>
            </div>
          </div>
        </header>

        {/* MAIN AREA */}
        <main className="flex-1 overflow-y-auto px-3 sm:px-5 md:px-6 lg:px-8 py-4 space-y-5">

          {/* SUMMARY CARDS */}
          <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            <StatCard label="New Jobs Today" value="07" sub="Fresh service entries" />
            <StatCard label="In Progress" value="12" sub="Currently repairing" />
            <StatCard label="Ready to Deliver" value="05" sub="Awaiting pickup" />
            <StatCard label="Delivered" value="21" sub="Closed jobs today" />
          </section>

          {/* ADMIN MASTERS */}
          <section className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <h3 className="text-sm font-semibold mb-3">Admin Masters (Service Centre)</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
              <MasterCard title="Add Brand" desc="Add / edit all brands (Samsung, LG, Sony...)" />
              <MasterCard title="Add Product" desc="Add products with brand, category & model." link="/service-center/add-product" button="Go to Add Product" />
              <MasterCard title="Add Model No." desc="Map models under each brand & product." />
              <MasterCard title="Add Parts" desc="Define parts for each product/model." />
              <MasterCard title="Add Parts Price" desc="Set purchase & selling price for parts." />
              <MasterCard title="Add Parts Warranty Date" desc="Set warranty period on parts." />
              <MasterCard title="Edit / View / Delete" desc="View list & manage all master records." />
            </div>
          </section>

          {/* TODAY QUEUE TABLE */}
          <section className="rounded-2xl border border-white/10 bg-white/5 p-4 text-xs">
            <h3 className="text-sm font-semibold mb-2">Today Service Queue</h3>

            <div className="overflow-x-auto">
              <table className="min-w-full border border-white/10 rounded-2xl overflow-hidden">
                <thead className="bg-white/10 whitespace-nowrap">
                  <tr>
                    <th className="px-3 py-2 text-left">Job No</th>
                    <th className="px-3 py-2 text-left">Client</th>
                    <th className="px-3 py-2 text-left">Product</th>
                    <th className="px-3 py-2 text-left">Issue</th>
                    <th className="px-3 py-2 text-left">Status</th>
                    <th className="px-3 py-2 text-left">Expected</th>
                  </tr>
                </thead>

                <tbody className="whitespace-nowrap">
                  {[
                    { job: "SC-101", client: "Rohan Sharma", product: "LED TV - Samsung", issue: "No display", status: "In Progress", eta: "Today 5:00 PM" },
                    { job: "SC-102", client: "Priya Verma", product: "AC - LG", issue: "Not cooling", status: "Ready", eta: "Ready to Deliver" },
                    { job: "SC-103", client: "Amit Patel", product: "Washing Machine - IFB", issue: "Water leakage", status: "New", eta: "Tomorrow" },
                  ].map(r => (
                    <tr key={r.job} className="border-t border-white/10">
                      <td className="px-3 py-2">{r.job}</td>
                      <td className="px-3 py-2">{r.client}</td>
                      <td className="px-3 py-2">{r.product}</td>
                      <td className="px-3 py-2">{r.issue}</td>
                      <td className="px-3 py-2">
                        <span className="px-2 py-1 rounded-full text-[10px] bg-white/10">
                          {r.status}
                        </span>
                      </td>
                      <td className="px-3 py-2">{r.eta}</td>
                    </tr>
                  ))}
                </tbody>

              </table>
            </div>
          </section>

        </main>
      </div>
    </div>
  );
};

const SideItem = ({ label, to, active }) => (
  <Link
    to={to}
    className={`w-full block px-3 py-2 rounded-xl text-[13px] transition ${
      active ? "bg-white text-black" : "text-white/70 hover:bg-white/10"
    }`}
  >
    {label}
  </Link>
);

const StatCard = ({ label, value, sub }) => (
  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
    <p className="text-[10px] uppercase tracking-[0.2em] text-white/50 mb-1">
      {label}
    </p>
    <p className="text-xl font-semibold">{value}</p>
    <p className="text-[11px] text-white/60">{sub}</p>
  </div>
);

const MasterCard = ({ title, desc, link, button }) => (
  <div className="border border-white/15 rounded-2xl p-3 flex flex-col justify-between">
    <div>
      <p className="text-[11px] font-semibold mb-1">{title}</p>
      <p className="text-white/70 text-[11px] mb-2">{desc}</p>
    </div>

    {link && (
      <Link
        to={link}
        className="inline-block mt-1 text-[11px] px-3 py-1 rounded-full border border-white/40 hover:bg-white hover:text-black transition text-center"
      >
        {button || "Open"}
      </Link>
    )}
  </div>
);

export default ServiceCenter;
