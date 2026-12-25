import { Database, LayoutDashboard, Package, Settings2, X, Zap } from "lucide-react";

const icons = { overview: LayoutDashboard, products: Package, cache: Database };

export default function Sidebar({ activePage, onNavigate, mobileOpen, onClose }) {
  const links = [
    { id: "overview", label: "Overview" },
    { id: "products", label: "Products" },
    { id: "cache", label: "Redis Cache" },
  ];
  return <>
    {mobileOpen && <button aria-label="Close menu" onClick={onClose} className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden" />}
    <aside className={`fixed inset-y-0 left-0 z-50 flex w-[260px] flex-col bg-[#111827] text-white transition-transform lg:translate-x-0 ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}>
      <div className="flex h-[76px] items-center justify-between border-b border-white/10 px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500"><Zap size={21}/></div>
          <div><p className="font-bold">RedisLab</p><p className="text-[11px] text-slate-400">Developer workspace</p></div>
        </div>
        <button onClick={onClose} className="lg:hidden"><X size={19}/></button>
      </div>
      <div className="px-4 pt-7">
        <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-widest text-slate-500">Workspace</p>
        <nav className="space-y-1">
          {links.map(link => {
            const Icon = icons[link.id];
            return <button key={link.id} onClick={() => onNavigate(link.id)} className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium ${activePage === link.id ? "bg-indigo-500 text-white" : "text-slate-400 hover:bg-white/5 hover:text-white"}`}>
              <Icon size={18}/>{link.label}
              {activePage === link.id && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-white"/>}
            </button>;
          })}
        </nav>
      </div>
      <div className="mt-auto p-4">
        <div className="rounded-2xl border border-white/10 bg-white/[.04] p-4">
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold"><Database size={15} className="text-emerald-400"/>Redis integration</div>
          <p className="text-[11px] leading-5 text-slate-400">Redis cache is configured in the backend. Live metrics need a monitoring endpoint.</p>
          <div className="mt-3 flex items-center gap-2 text-[11px] text-emerald-300"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400"/>Configured</div>
        </div>
        <div className="mt-4 flex items-center gap-2 px-2 text-[11px] text-slate-500"><Settings2 size={14}/>Redis Learning Lab</div>
      </div>
    </aside>
  </>;
}
