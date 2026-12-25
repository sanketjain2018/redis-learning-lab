
import { useCallback, useEffect, useMemo, useState } from "react";

import {
  Activity,
  Boxes,
  Package,
  Plus,
  RefreshCw,
  Search,
  Zap,
  Upload,
} from "lucide-react";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import StatCard from "./components/StatCard";
import ProductTable from "./components/ProductTable";
import ProductForm from "./components/ProductForm";
import CacheAnalytics from "./components/CacheAnalytics";

import {
  getProducts,
  createProduct,
  createBulkProducts,
  updateProduct,
  deleteProduct,
} from "./services/productService";

// SAMPLE PRODUCTS
const sampleProducts = [
  { name: "Dell Inspiron Laptop", price: 55000, category: "Electronics" },
  { name: "HP Wireless Mouse", price: 799, category: "Accessories" },
  { name: "Logitech Keyboard", price: 1499, category: "Accessories" },
  { name: "Samsung Monitor", price: 12500, category: "Electronics" },
  { name: "iPhone 16", price: 72999, category: "Mobiles" },
  { name: "Samsung Galaxy S24", price: 59999, category: "Mobiles" },
  { name: "Sony Bluetooth Headphones", price: 2999, category: "Audio" },
  { name: "JBL Bluetooth Speaker", price: 3499, category: "Audio" },
  { name: "Lenovo Laptop Stand", price: 899, category: "Accessories" },
  { name: "WD 1TB External SSD", price: 6499, category: "Storage" },
  { name: "Canon Wireless Printer", price: 8999, category: "Electronics" },
  { name: "TP-Link Wi-Fi Router", price: 2199, category: "Networking" },
  { name: "SanDisk 128GB Pen Drive", price: 699, category: "Storage" },
  { name: "Mi Power Bank", price: 1799, category: "Accessories" },
  { name: "Apple USB-C Adapter", price: 1900, category: "Accessories" },
];

export default function App() {
  const [page, setPage] = useState("overview");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [bulkLoading, setBulkLoading] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // LOAD PRODUCTS
  const load = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await getProducts();

      setProducts(
        Array.isArray(response.data) ? response.data : []
      );
    } catch (e) {
      setError(
        e.response?.data?.message ||
        e.message ||
        "Could not load products."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  // SEARCH PRODUCTS
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();

    return q
      ? products.filter((p) =>
          [p.name, p.category, p.id].some((v) =>
            String(v ?? "").toLowerCase().includes(q)
          )
        )
      : products;
  }, [products, search]);

  // CREATE OR UPDATE PRODUCT
  const save = async (data) => {
    setSaving(true);
    setError("");
    setNotice("");

    try {
      if (editing) {
        await updateProduct(editing.id, data);
        setNotice("Product updated successfully.");
      } else {
        await createProduct(data);
        setNotice("Product created successfully.");
      }

      setModal(false);
      setEditing(null);

      await load();
    } catch (e) {
      setError(
        e.response?.data?.message ||
        e.message ||
        "Could not save product."
      );
    } finally {
      setSaving(false);
    }
  };

  // DELETE PRODUCT
  const remove = async (product) => {
    if (!window.confirm(`Delete "${product.name}"?`)) {
      return;
    }

    setError("");
    setNotice("");

    try {
      await deleteProduct(product.id);

      setNotice("Product deleted successfully.");

      await load();
    } catch (e) {
      setError(
        e.response?.data?.message ||
        e.message ||
        "Could not delete product."
      );
    }
  };

  // ADD SAMPLE PRODUCTS
  const handleAddSampleProducts = async () => {
    if (bulkLoading) return;

    const confirmed = window.confirm(
      "Do you want to add all 15 sample products? Existing products with the same name and category will be skipped."
    );

    if (!confirmed) return;

    setBulkLoading(true);
    setError("");
    setNotice("");

    try {
      const response = await createBulkProducts(sampleProducts);

      const { createdCount, skippedCount } = response.data;

      setNotice(
        `${createdCount} products added successfully. ${skippedCount} duplicate products skipped.`
      );

      await load();
    } catch (e) {
      setError(
        e.response?.data?.message ||
        e.message ||
        "Unable to add sample products. Check the bulk API."
      );
    } finally {
      setBulkLoading(false);
    }
  };

  // DASHBOARD CALCULATIONS
  const total = products.reduce(
    (sum, product) => sum + Number(product.price || 0),
    0
  );

  const categories = new Set(
    products.map((product) => product.category).filter(Boolean)
  ).size;

  // OPEN CREATE FORM
  const openNew = () => {
    setEditing(null);
    setModal(true);
  };

  // OPEN EDIT FORM
  const openEdit = (product) => {
    setEditing(product);
    setModal(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">

      {/* SIDEBAR */}
      <Sidebar
        activePage={page}
        onNavigate={(p) => {
          setPage(p);
          setMobileOpen(false);
        }}
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      <div className="min-w-0 lg:pl-[260px]">

        {/* NAVBAR */}
        <Navbar
          onMenuClick={() => setMobileOpen(true)}
        />

        <main className="mx-auto w-full max-w-[1500px] px-4 py-7 sm:px-6 lg:px-8">

          {/* PAGE HEADER */}
          <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">

            <div>
              <p className="mb-2 text-sm font-bold tracking-widest text-indigo-600">
                REDIS LEARNING LAB
              </p>

              <h1 className="text-3xl font-bold tracking-tight">
                {page === "overview"
                  ? "Overview"
                  : page === "products"
                  ? "Products"
                  : "Redis cache"}
              </h1>

              <p className="mt-1 text-sm text-slate-500">
                Manage products and explore Redis caching behaviour.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">

              <button
                onClick={load}
                disabled={loading}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold shadow-sm transition hover:bg-slate-50 disabled:opacity-60"
              >
                <RefreshCw
                  size={16}
                  className={loading ? "animate-spin" : ""}
                />
                Refresh
              </button>

              {page !== "cache" && (
                <button
                  onClick={openNew}
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
                >
                  <Plus size={17} />
                  Add product
                </button>
              )}
            </div>
          </div>

          {/* ERROR MESSAGE */}
          {error && (
            <div className="mb-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
              Request failed: {error}

              <p className="mt-1 text-xs">
                Check Redis, Spring Boot and the API at localhost:5050.
              </p>
            </div>
          )}

          {/* SUCCESS MESSAGE */}
          {notice && (
            <div className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
              {notice}
            </div>
          )}

          {/* OVERVIEW PAGE */}
          {page === "overview" && (
            <div className="space-y-7">

              {/* SUMMARY CARDS */}
              <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

                <StatCard
                  title="Total products"
                  value={loading ? "—" : products.length}
                  caption="Records in current repository"
                  icon={Package}
                />

                <StatCard
                  title="Categories"
                  value={loading ? "—" : categories}
                  caption="Distinct product categories"
                  icon={Boxes}
                  tone="violet"
                />

                <StatCard
                  title="Catalogue value"
                  value={
                    loading
                      ? "—"
                      : `₹${total.toLocaleString("en-IN")}`
                  }
                  caption="Sum of listed prices"
                  icon={Activity}
                  tone="emerald"
                />

                <StatCard
                  title="Cache layer"
                  value="Redis"
                  caption="Spring Data Redis configured"
                  icon={Zap}
                  tone="amber"
                />

              </section>

              {/* RECENT PRODUCTS - FULL WIDTH */}
              <section className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">

                <div className="mb-5 flex items-center justify-between gap-3">
                  <div>
                    <h2 className="font-bold text-slate-900">
                      Recent products
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                      Latest product records
                    </p>
                  </div>

                  <button
                    onClick={() => setPage("products")}
                    className="shrink-0 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
                  >
                    View all →
                  </button>
                </div>

                <ProductTable
                  products={products.slice(0, 5)}
                  loading={loading}
                  onEdit={openEdit}
                  onDelete={remove}
                  compact
                />

              </section>

              {/* CACHE ANALYTICS - FULL WIDTH */}
              <section className="min-w-0">
                <CacheAnalytics />
              </section>

            </div>
          )}

          {/* PRODUCTS PAGE */}
          {page === "products" && (
            <section className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">

              <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">

                <div>
                  <h2 className="font-bold">
                    Product inventory
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    {products.length} product(s)
                  </p>
                </div>

                <div className="flex flex-col gap-2 sm:flex-row">

                  {/* SEARCH */}
                  <div className="relative w-full sm:max-w-xs">
                    <Search
                      size={16}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search products..."
                      className="w-full rounded-xl border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50"
                    />
                  </div>

                  {/* BULK INSERT */}
                  <button
                    onClick={handleAddSampleProducts}
                    disabled={bulkLoading}
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Upload size={17} />

                    {bulkLoading
                      ? "Adding Products..."
                      : "Add 15 Sample Products"}
                  </button>

                </div>
              </div>

              <ProductTable
                products={filtered}
                loading={loading}
                onEdit={openEdit}
                onDelete={remove}
              />

            </section>
          )}

          {/* REDIS CACHE PAGE */}
          {page === "cache" && (
            <section className="min-w-0">
              <CacheAnalytics expanded />
            </section>
          )}

          {/* FOOTER */}
          <footer className="mt-8 flex flex-col gap-2 border-t border-slate-200 py-5 text-xs text-slate-400 sm:flex-row sm:justify-between">
            <span>
              Redis Learning Lab · React + Spring Boot
            </span>

            <span>
              Demo environment
            </span>
          </footer>

        </main>
      </div>

      {/* PRODUCT CREATE / UPDATE MODAL */}
      {modal && (
        <ProductForm
          product={editing}
          saving={saving}
          onClose={() => {
            setModal(false);
            setEditing(null);
          }}
          onSubmit={save}
        />
      )}

    </div>
  );
}
