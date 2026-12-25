import { Bell, CircleHelp, Menu } from "lucide-react";

export default function Navbar({ onMenuClick }) {
  return <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur sm:px-6 lg:px-8">
    <div className="flex items-center gap-3">
      <button onClick={onMenuClick} className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"><Menu size={20}/></button>
      <div className="hidden gap-2 text-sm text-slate-400 sm:flex"><span>Workspace</span><span>/</span><span className="font-semibold text-slate-700">Redis Learning Lab</span></div>
      <span className="text-sm font-semibold sm:hidden">RedisLab</span>
    </div>
    <div className="flex items-center gap-2 sm:gap-4">
      <span className="hidden items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 sm:flex"><span className="h-2 w-2 rounded-full bg-emerald-500"/>Redis configured</span>
      <button title="Help" className="rounded-xl p-2 text-slate-400 hover:bg-slate-100"><CircleHelp size={19}/></button>
      <button title="Notifications" className="rounded-xl p-2 text-slate-400 hover:bg-slate-100"><Bell size={19}/></button>
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700">RL</div>
    </div>
  </header>;
}
