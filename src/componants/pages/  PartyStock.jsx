import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const PartyStock = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <div className="min-h-screen bg-black text-white lg:flex relative grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3">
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
            <p className="text-[11px] uppercase tracking-[0.3em] text-white/40">Service Centre</p>
            <h1 className="text-xl font-semibold mt-1">Admin Panel</h1>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="md:hidden text-white">✕</button>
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

      {/* MAIN */}
      <div className="flex-1 flex flex-col">

        {/* TOPBAR */}
        <header className="sticky top-0 z-20 border-b border-white/10 bg-black/80 backdrop-blur">
          <div className="px-4 lg:px-6 py-3 flex items-center justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-white/40">Party & Stock</p>
              <h2 className="text-lg md:text-xl font-semibold">Vendor, Purchase & Stock</h2>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto px-3 sm:px-4 lg:px-6 py-4 space-y-4">

          {/* TOP STATS */}
          <section className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <Stat label="Total Parties" value="18" sub="Vendors / Suppliers" />
            <Stat label="Total Parts" value="240" sub="Active stock items" />
            <Stat label="Low Stock" value="09" sub="Need to reorder" />
          </section>

          {/* ADD PARTY FORM */}
          <section className="rounded-2xl border border-white/10 bg-white/5 p-4 max-w-4xl">
            <h3 className="text-sm font-semibold mb-3">Add Party (Vendor)</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <Input label="Vendor Name" />
              <Input label="GST No." />
              <Input label="Phone" />
              <Input label="Address" />
            </div>
            <button className="mt-3 px-4 py-2 text-xs rounded-full border border-white/40 hover:bg-white hover:text-black">
              Save Vendor
            </button>
          </section>

          {/* PURCHASE ENTRY */}
          <section className="rounded-2xl border border-white/10 bg-white/5 p-4 max-w-4xl">
            <h3 className="text-sm font-semibold mb-3">New Purchase (Stock Increase)</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <Select label="Party" options={["Samsung Dealer", "LG Dealer", "IFB Dealer"]} />
              <Select label="Part Name" options={["Panel", "Compressor", "Water Pump"]} />
              <Input label="Quantity" />
              <Input label="Purchase Price" />
            </div>
            <button className="mt-3 px-4 py-2 text-xs rounded-full border border-white/40 hover:bg-white hover:text-black">
              Save Purchase
            </button>
          </section>

          {/* STOCK TABLE */}
          <section className="rounded-2xl border border-white/10 bg-white/5 p-4 text-xs">
            <h3 className="text-sm font-semibold mb-2">Current Stock</h3>
            <div className="overflow-x-auto">
              <table className="min-w-full border border-white/10 rounded-xl overflow-hidden">
                <thead className="bg-white/10">
                  <tr>
                    <th className="px-3 py-2">Part</th>
                    <th className="px-3 py-2">Brand</th>
                    <th className="px-3 py-2">Qty</th>
                    <th className="px-3 py-2">Warranty</th>
                    <th className="px-3 py-2">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { name: "Panel 43\"", brand: "Samsung", qty: 4, warranty: "3 Months" },
                    { name: "Compressor 1.5T", brand: "LG", qty: 2, warranty: "6 Months" },
                  ].map((r, i) => (
                    <tr key={i} className="border-t border-white/10">
                      <td className="px-3 py-2">{r.name}</td>
                      <td className="px-3 py-2">{r.brand}</td>
                      <td className="px-3 py-2">{r.qty}</td>
                      <td className="px-3 py-2">{r.warranty}</td>
                      <td className="px-3 py-2">
                        <span className="underline mr-3">Edit</span>
                        <span className="underline text-red-300">Delete</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* SALE HISTORY */}
          <section className="rounded-2xl border border-white/10 bg-white/5 p-4 text-xs">
            <h3 className="text-sm font-semibold mb-2">Parts Sale History</h3>
            <ul className="text-white/70 list-disc list-inside space-y-1">
              <li>Panel used in service SC-101</li>
              <li>Water Pump sold (Invoice INV-102)</li>
              <li>Compressor used in SC-121</li>
            </ul>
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

const Stat = ({ label, value, sub }) => (
  <div className="border border-white/10 rounded-xl bg-white/5 p-4">
    <p className="text-[10px] uppercase">{label}</p>
    <h3 className="text-xl font-semibold">{value}</h3>
    <p className="text-[11px] text-white/60">{sub}</p>
  </div>
);

const Input = ({ label }) => (
  <div>
    <label className="block mb-1 text-white/70">{label}</label>
    <input className="w-full bg-black border border-white/30 rounded-xl px-3 py-2 text-xs" />
  </div>
);

const Select = ({ label, options }) => (
  <div>
    <label className="block mb-1 text-white/70">{label}</label>
    <select className="w-full bg-black border border-white/30 rounded-xl px-3 py-2 text-xs">
      <option>Select</option>
      {options.map((o) => <option key={o}>{o}</option>)}
    </select>
  </div>
);

export default PartyStock;
