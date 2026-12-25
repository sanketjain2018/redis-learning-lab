import { Edit3, PackageOpen, Trash2 } from "lucide-react";

export default function ProductTable({ products, loading, onEdit, onDelete, compact = false }) {
  if (loading) return <div className="py-12 text-center text-sm text-slate-400">Loading products…</div>;
  if (!products.length) return <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 px-5 py-12 text-center">
    <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400"><PackageOpen size={23}/></div>
    <p className="text-sm font-semibold text-slate-700">No products found</p><p className="mt-1 text-xs text-slate-400">Create a product to see it listed here.</p>
  </div>;
  return <div className="overflow-x-auto"><table className="w-full min-w-[560px] text-left">
    <thead><tr className="border-b border-slate-100 text-[11px] font-bold uppercase tracking-wider text-slate-400"><th className="px-3 py-3">Product</th><th className="px-3 py-3">Category</th><th className="px-3 py-3">Price</th>{!compact && <th className="px-3 py-3 text-right">Actions</th>}</tr></thead>
    <tbody className="divide-y divide-slate-100">{products.map(p => <tr key={p.id} className="hover:bg-slate-50/80">
      <td className="px-3 py-4"><div className="flex items-center gap-3"><div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600"><PackageOpen size={17}/></div><div><p className="text-sm font-semibold text-slate-800">{p.name}</p><p className="max-w-[180px] truncate text-[10px] text-slate-400">{p.id}</p></div></div></td>
      <td className="px-3 py-4"><span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">{p.category}</span></td>
      <td className="px-3 py-4 text-sm font-semibold text-slate-800">₹{Number(p.price).toLocaleString("en-IN")}</td>
      {!compact && <td className="px-3 py-4"><div className="flex justify-end gap-1"><button onClick={() => onEdit(p)} title="Edit" className="rounded-lg p-2 text-slate-400 hover:bg-indigo-50 hover:text-indigo-600"><Edit3 size={16}/></button><button onClick={() => onDelete(p)} title="Delete" className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600"><Trash2 size={16}/></button></div></td>}
    </tr>)}</tbody>
  </table></div>;
}
