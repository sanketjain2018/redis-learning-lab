import { useEffect, useState } from "react";
import { X } from "lucide-react";

export default function ProductForm({ product, saving, onClose, onSubmit }) {
  const [form, setForm] = useState({ name: "", price: "", category: "" });
  const [validation, setValidation] = useState("");
  useEffect(() => {
    setForm(product ? { name: product.name ?? "", price: String(product.price ?? ""), category: product.category ?? "" } : { name: "", price: "", category: "" });
    setValidation("");
  }, [product]);
  const change = e => setForm(current => ({ ...current, [e.target.name]: e.target.value }));
  const submit = e => {
    e.preventDefault();
    const price = Number(form.price);
    if (!form.name.trim() || !form.category.trim() || !Number.isFinite(price) || price <= 0) { setValidation("Enter a product name, category and a price greater than zero."); return; }
    onSubmit({ name: form.name.trim(), price, category: form.category.trim() });
  };
  return <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm" onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}>
    <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
      <div className="mb-6 flex items-start justify-between"><div><p className="text-xs font-bold uppercase tracking-wider text-indigo-600">{product ? "Edit record" : "New record"}</p><h2 className="mt-1 text-xl font-bold">{product ? "Update product" : "Add a product"}</h2><p className="mt-1 text-sm text-slate-500">Enter the product details below.</p></div><button onClick={onClose} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"><X size={19}/></button></div>
      <form onSubmit={submit} className="space-y-4">
        <label className="block"><span className="mb-1.5 block text-xs font-semibold text-slate-600">Product name</span><input name="name" value={form.name} onChange={change} placeholder="Wireless Headphones" className="w-full rounded-xl border border-slate-200 px-3.5 py-3 text-sm outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50"/></label>
        <div className="grid gap-4 sm:grid-cols-2"><label className="block"><span className="mb-1.5 block text-xs font-semibold text-slate-600">Price (₹)</span><input name="price" type="number" min="0.01" step="0.01" value={form.price} onChange={change} placeholder="2499" className="w-full rounded-xl border border-slate-200 px-3.5 py-3 text-sm outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50"/></label><label className="block"><span className="mb-1.5 block text-xs font-semibold text-slate-600">Category</span><input name="category" value={form.category} onChange={change} placeholder="Electronics" className="w-full rounded-xl border border-slate-200 px-3.5 py-3 text-sm outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50"/></label></div>
        {validation && <p className="rounded-lg bg-rose-50 px-3 py-2 text-xs text-rose-700">{validation}</p>}
        <div className="flex justify-end gap-2 border-t border-slate-100 pt-5"><button type="button" onClick={onClose} className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600">Cancel</button><button disabled={saving} className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60">{saving ? "Saving…" : product ? "Save changes" : "Create product"}</button></div>
      </form>
    </div>
  </div>;
}
