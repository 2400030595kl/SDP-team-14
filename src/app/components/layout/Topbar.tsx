import { Search, LogOut, Sparkles } from "lucide-react";
import { useAppData } from "../../lib/AppDataContext";

interface TopbarProps {
  onLogout: () => void;
  onStartTour: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export function Topbar({ onLogout, onStartTour, searchQuery, onSearchChange }: TopbarProps) {
  const { currentUser } = useAppData();

  return (
    <header className="border-b border-slate-800/50 bg-[#0b1220]/50 backdrop-blur-sm">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94a3b8]" />
            <input
              type="text"
              placeholder="Search events..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-800/50 border border-slate-700/50 rounded-lg text-sm text-[#E6EEF8] placeholder:text-[#94a3b8] focus:outline-none focus:border-[#4f46e5] transition-colors"
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={onStartTour}
            className="flex items-center gap-2 px-3 py-2 text-sm bg-gradient-to-r from-[#4f46e5] to-[#06b6d4] text-white rounded-lg hover:shadow-lg transition-all"
          >
            <Sparkles className="w-4 h-4" />
            <span>Start Tour</span>
          </button>

          <div className="flex items-center gap-3 pl-4 border-l border-slate-700/50">
            <div className="text-right">
              <div className="text-sm font-medium text-[#E6EEF8]">{currentUser?.name ?? "Admin User"}</div>
              <div className="text-xs text-[#94a3b8]">{currentUser?.email ?? "admin@erp.com"}</div>
            </div>
            <div className="px-3 py-1 bg-gradient-to-r from-[#4f46e5] to-[#06b6d4] text-white text-xs font-medium rounded-full">
              {(currentUser?.role ?? "admin").toUpperCase()}
            </div>
          </div>

          <button
            onClick={onLogout}
            className="p-2 text-[#94a3b8] hover:text-[#ef4444] hover:bg-slate-800/50 rounded-lg transition-colors"
            title="Logout"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
