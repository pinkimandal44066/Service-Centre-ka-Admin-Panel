import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const ServiceAddProduct = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { pathname } = useLocation();

  const [form, setForm] = useState({
    brand: "",
    productType: "",
    model: "",
    warranty: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // interview ke liye UI enough hai, yaha bas console log
    console.log("New product:", form);
    alert("Product saved (demo only)");
  };

  return (
    <div className="min-h-screen bg-black text-white flex relative  grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3">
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

      {/* MAIN */}
      <div className="flex-1 flex flex-col">
        <header className="sticky top-0 z-20 border-b border-white/10 bg-black/80 backdrop-blur">
          <div className="px-4 lg:px-6 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSidebarOpen(true)}
                className="md:hidden text-white text-xl"
              >
                ☰
              </button>
              <div>
                <p className="text-[10px] uppercase tracking-[0.3em] text-white/40">
                  Service Centre / Admin Masters
                </p>
                <h2 className="text-lg md:text-xl font-semibold">
                  Add Product
                </h2>
              </div>
            </div>
          </div>
        </header>

    <section className="rounded-2xl border border-white/10 bg-white/5 p-4 w-full max-w-full">


          {/* FORM CARD */}
    <section className="flex-1 overflow-y-auto px-3 sm:px-4 lg:px-6 py-4 space-y-4 max-w-full overflow-x-hidden">


            <h3 className="text-sm font-semibold mb-3">Add Product (Brand / Product / Model)</h3>

            <form onSubmit={handleSubmit} className="space-y-3 text-xs">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block mb-1 text-white/70">Brand</label>
                  <select
                    name="brand"
                    value={form.brand}
                    onChange={handleChange}
                    className="w-full bg-black border border-white/30 rounded-xl px-3 py-2 text-xs outline-none"
                    required
                  >
                    <option value="">Select Brand</option>
                    <option>Samsung</option>
                    <option>LG</option>
                    <option>Sony</option>
                    <option>IFB</option>
                  </select>
                </div>

                <div>
                  <label className="block mb-1 text-white/70">Product Type</label>
                  <select
                    name="productType"
                    value={form.productType}
                    onChange={handleChange}
                    className="w-full bg-black border border-white/30 rounded-xl px-3 py-2 text-xs outline-none"
                    required
                  >
                    <option value="">Select Product</option>
                    <option>LED TV</option>
                    <option>AC</option>
                    <option>Washing Machine</option>
                    <option>Refrigerator</option>
                  </select>
                </div>

                <div>
                  <label className="block mb-1 text-white/70">Model No.</label>
                  <select
                    name="model"
                    value={form.model}
                    onChange={handleChange}
                    className="w-full bg-black border border-white/30 rounded-xl px-3 py-2 text-xs outline-none"
                    required
                  >
                    <option value="">Select Model</option>
                    <option>Model 101</option>
                    <option>Model 202</option>
                    <option>Model 303</option>
                  </select>
                </div>

                <div>
                  <label className="block mb-1 text-white/70">Standard Warranty</label>
                  <select
                    name="warranty"
                    value={form.warranty}
                    onChange={handleChange}
                    className="w-full bg-black border border-white/30 rounded-xl px-3 py-2 text-xs outline-none"
                  >
                    <option value="">Select Warranty</option>
                    <option>3 Months</option>
                    <option>6 Months</option>
                    <option>1 Year</option>
                    <option>2 Years</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="mt-2 px-4 py-2 rounded-full border border-white/60 text-xs hover:bg-white hover:text-black transition"
              >
                Save Product
              </button>
            </form>
          </section>

          {/* EXISTING PRODUCTS TABLE */}
          <section className="rounded-2xl border border-white/10 bg-white/5 p-4 text-xs">
            <h3 className="text-sm font-semibold mb-2">Existing Products (Sample)</h3>
          <div className="overflow-x-auto w-full">

              <table className="min-w-full border border-white/10 rounded-2xl overflow-hidden">
                <thead className="bg-white/10">
                  <tr>
                    <th className="px-3 py-2 text-left">Brand</th>
                    <th className="px-3 py-2 text-left">Product</th>
                    <th className="px-3 py-2 text-left">Model</th>
                    <th className="px-3 py-2 text-left">Warranty</th>
                    <th className="px-3 py-2 text-left">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { brand: "Samsung", product: "LED TV", model: "43S101", warranty: "1 Year" },
                    { brand: "LG", product: "AC", model: "AC18LGX", warranty: "1 Year" },
                    { brand: "IFB", product: "Washing Machine", model: "WM7KG", warranty: "2 Years" },
                  ].map((row, i) => (
                    <tr key={i} className="border-t border-white/10">
                      <td className="px-3 py-2">{row.brand}</td>
                      <td className="px-3 py-2">{row.product}</td>
                      <td className="px-3 py-2">{row.model}</td>
                      <td className="px-3 py-2">{row.warranty}</td>
                      <td className="px-3 py-2">
                        <span className="text-[11px] underline cursor-pointer mr-3">Edit</span>
                        <span className="text-[11px] underline cursor-pointer text-red-300">Delete</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

        </section>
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

export default ServiceAddProduct;
