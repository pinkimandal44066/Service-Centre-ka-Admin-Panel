import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const Invoices = () => {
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

      <div className="flex-1 flex flex-col">
        <header className="sticky top-0 z-20 border-b border-white/10 bg-black/80 backdrop-blur">
          <div className="px-4 lg:px-6 py-3 flex items-center justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-white/40">
                Invoices
              </p>
              <h2 className="text-lg md:text-xl font-semibold">
                View / Edit / Delete Invoices
              </h2>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto px-3 sm:px-4 lg:px-6 py-4 space-y-4 text-xs">

          <section className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <Stat label="Invoices Today" value="14" sub="Generated" />
            <Stat label="Pending Payment" value="03" sub="Unpaid" />
            <Stat label="GST Today" value="₹ 4,320" sub="CGST + SGST" />
          </section>

          <section className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <h3 className="text-sm font-semibold mb-2">Invoice List</h3>
            <div className="overflow-x-auto">
              <table className="min-w-full border border-white/10 rounded-2xl overflow-hidden">
                <thead className="bg-white/10">
                  <tr>
                    <th className="px-3 py-2 text-left">Invoice No</th>
                    <th className="px-3 py-2 text-left">Date & Time</th>
                    <th className="px-3 py-2 text-left">Client</th>
                    <th className="px-3 py-2 text-left">Amount</th>
                    <th className="px-3 py-2 text-left">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { no: "INV-101", date: "Today 10:20 AM", client: "Rohan", amount: "₹ 2,500", status: "Paid" },
                    { no: "INV-102", date: "Today 11:45 AM", client: "Priya", amount: "₹ 3,200", status: "Pending" },
                    { no: "INV-103", date: "Today 12:10 PM", client: "Amit", amount: "₹ 1,750", status: "Paid" },
                  ].map(r => (
                    <tr key={r.no} className="border-t border-white/10">
                      <td className="px-3 py-2">{r.no}</td>
                      <td className="px-3 py-2">{r.date}</td>
                      <td className="px-3 py-2">{r.client}</td>
                      <td className="px-3 py-2">{r.amount}</td>
                      <td className="px-3 py-2">{r.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <h3 className="text-sm font-semibold mb-2">Invoice Fields (as per notebook)</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              <Field title="Basic" items={["Date & Time", "Invoice No", "Memo No"]} />
              <Field title="Client" items={["Client Name", "Number", "Address"]} />
              <Field title="Product" items={["Product", "Brand", "Model"]} />
              <Field title="Received" items={["Received Date & Time"]} />
              <Field title="Service & Parts" items={["Parts (if new parts added)", "Service charge", "Sub Total"]} />
              <Field title="Tax" items={["CGST", "SGST", "Final Payable", "Amount in Words"]} />
              <Field title="Other" items={["Signature"]} />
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

const Stat = ({ label, value, sub }) => (
  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
    <p className="text-[10px] uppercase tracking-[0.2em] text-white/50 mb-1">
      {label}
    </p>
    <p className="text-xl font-semibold">{value}</p>
    <p className="text-[11px] text-white/60">{sub}</p>
  </div>
);

const Field = ({ title, items }) => (
  <div className="border border-white/15 rounded-2xl p-3 text-xs">
    <p className="text-[11px] font-semibold mb-1">{title}</p>
    <ul className="list-disc list-inside text-white/70">
      {items.map(i => <li key={i}>{i}</li>)}
    </ul>
  </div>
);

export default Invoices;
