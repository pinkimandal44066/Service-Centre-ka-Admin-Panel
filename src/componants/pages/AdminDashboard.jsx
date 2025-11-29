import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const serviceData = [
  { name: "Mon", value: 12 },
  { name: "Tue", value: 18 },
  { name: "Wed", value: 9 },
  { name: "Thu", value: 22 },
  { name: "Fri", value: 17 },
  { name: "Sat", value: 25 },
  { name: "Sun", value: 14 },
];

const partsStockData = [
  { name: "Jan", value: 120 },
  { name: "Feb", value: 90 },
  { name: "Mar", value: 160 },
  { name: "Apr", value: 110 },
  { name: "May", value: 180 },
  { name: "Jun", value: 140 },
];

const AdminDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <div className="min-h-screen bg-black text-white flex relative">

      {/* MOBILE SIDEBAR OVERLAY */}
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

          {/* Close Button Mobile */}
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

      {/* MAIN AREA */}
      <div className="flex-1 flex flex-col">

        {/* TOP BAR */}
        <header className="sticky top-0 z-20 border-b border-white/10 bg-black/80 backdrop-blur">
          <div className="px-4 lg:px-6 py-3 flex items-center justify-between">

            {/* LEFT */}
            <div className="flex items-center gap-3">
              {/* MOBILE MENU BUTTON */}
              <button
                onClick={() => setSidebarOpen(true)}
                className="md:hidden text-white text-xl"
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

            {/* RIGHT */}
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

        {/* MAIN CONTENT */}
        <main className="flex-1 overflow-y-auto px-3 sm:px-4 lg:px-6 py-4 space-y-4">

          {/* STATS ROW */}
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <BigCard />
            <StatCard label="Today Services" value="18" sub="Total service entries" />
            <StatCard label="Pending Invoices" value="05" sub="Need to close" />
            <StatCard label="Low Stock Parts" value="12" sub="Check stock" />
          </section>

          {/* GRAPHS + MODULES */}
          <section className="grid grid-cols-1 xl:grid-cols-3 gap-4">

            {/* LEFT GRAPHS */}
            <div className="xl:col-span-2 space-y-4">

              {/* SERVICES GRAPH */}
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <GraphHeader title="Services per Day" />
                <div className="h-52 sm:h-64 lg:h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={serviceData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
                      <XAxis dataKey="name" stroke="#ffffff60" tick={{ fontSize: 10 }} />
                      <YAxis stroke="#ffffff60" tick={{ fontSize: 10 }} />
                      <Tooltip contentStyle={{
                          backgroundColor: "#000",
                          borderRadius: "0.75rem",
                          border: "1px solid #ffffff40",
                          fontSize: 11,
                        }}
                      />
                      <Line type="monotone" dataKey="value" stroke="#ffffff" strokeWidth={2} dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* PARTS GRAPH */}
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <GraphHeader title="Parts Stock Movement (Monthly)" />
                <div className="h-52 sm:h-64 lg:h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={partsStockData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
                      <XAxis dataKey="name" stroke="#ffffff60" tick={{ fontSize: 10 }} />
                      <YAxis stroke="#ffffff60" tick={{ fontSize: 10 }} />
                      <Tooltip contentStyle={{
                          backgroundColor: "#000",
                          borderRadius: "0.75rem",
                          border: "1px solid #ffffff40",
                          fontSize: 11,
                        }}
                      />
                      <Bar dataKey="value" fill="#ffffff" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* RIGHT MODULES */}
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 flex flex-col gap-3 h-fit">
              <p className="text-[10px] uppercase tracking-[0.3em] text-white/40">
                Modules
              </p>
              <h3 className="text-sm font-semibold mb-1">Service Centre Modules</h3>

              <SectionCard title="Admin Masters" items={[
                "Add Brand", "Add Product", "Add Model No",
                "Add Parts", "Add Parts Price", "Add Parts Warranty Date",
                "Edit / View / Delete sab"
              ]} />

              <SectionCard title="Invoices" items={[
                "View / Edit / Delete Invoices", "Invoice Date & Time",
                "Client details", "Service + Parts + GST"
              ]} />

              <SectionCard title="Party & Stock" items={[
                "Add Party (Vendor)", "New Purchase (stock calculation)",
                "Sale & Parts Sale History", "View / Edit Stock"
              ]} />

              <SectionCard title="Reports" items={[
                "Service Report", "Parts Report", "Sales Report",
                "Purchase Report", "Product/Parts report"
              ]} />
            </div>
          </section>

          {/* INVOICE FIELD LIST */}
          <section className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <GraphHeader title="Invoice Fields" />

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-xs">
              <InvoiceField title="Basic Details" items={["Date & Time", "Invoice No", "Memo No"]} />
              <InvoiceField title="Client Info" items={["Name", "Phone", "Address"]} />
              <InvoiceField title="Product Info" items={["Product", "Brand", "Model", "Received Date"]} />
              <InvoiceField title="Service & Parts" items={["Issue Date", "Parts Added", "Service Charge", "Sub Total"]} />
              <InvoiceField title="Tax" items={["CGST", "SGST", "Final Payable", "Amount in Words"]} />
              <InvoiceField title="Other" items={["Signature"]} />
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

const BigCard = () => (
  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 col-span-1 sm:col-span-2 lg:col-span-1 xl:col-span-2">
    <p className="text-[10px] uppercase tracking-[0.3em] text-white/50">
      Today
    </p>
    <h2 className="text-2xl font-semibold mt-2">Service Centre</h2>
    <p className="text-[11px] text-white/60 mt-1">Service, invoices & parts summary</p>
  </div>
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

const SectionCard = ({ title, items }) => (
  <div className="border border-white/15 rounded-2xl p-3 text-xs hover:bg-white/10 transition">
    <p className="text-[11px] font-semibold mb-1">{title}</p>
    <ul className="list-disc list-inside space-y-0.5 text-white/70">
      {items.map((i) => <li key={i}>{i}</li>)}
    </ul>
  </div>
);

const InvoiceField = ({ title, items }) => (
  <div className="border border-white/15 rounded-2xl p-3">
    <p className="text-[11px] font-semibold mb-1">{title}</p>
    <ul className="list-disc list-inside text-white/70">
      {items.map((i) => <li key={i}>{i}</li>)}
    </ul>
  </div>
);

const GraphHeader = ({ title }) => (
  <div className="flex items-center justify-between mb-3">
    <h3 className="text-sm font-semibold">{title}</h3>
    <span className="text-[10px] text-white/50">Auto responsive</span>
  </div>
);

export default AdminDashboard;
