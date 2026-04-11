import { NavLink } from "react-router";
import { 
  LayoutDashboard, 
  Calendar, 
  Users, 
  CalendarDays, 
  BarChart3, 
  Settings 
} from "lucide-react";

const navItems = [
  { to: "/", icon: LayoutDashboard, label: "Dashboard", id: "nav-dashboard" },
  { to: "/events", icon: Calendar, label: "Events", id: "nav-events" },
  { to: "/participants", icon: Users, label: "Participants", id: "nav-participants" },
  { to: "/calendar", icon: CalendarDays, label: "Calendar", id: "nav-calendar" },
  { to: "/reports", icon: BarChart3, label: "Reports", id: "nav-reports" },
  { to: "/settings", icon: Settings, label: "Settings", id: "nav-settings" },
];

export function Sidebar() {
  return (
    <aside className="w-64 border-r border-slate-800/50 flex flex-col">
      <div className="p-6 border-b border-slate-800/50">
        <h1 className="text-xl font-semibold bg-gradient-to-r from-[#4f46e5] to-[#06b6d4] bg-clip-text text-transparent">
          Activities
        </h1>
      </div>
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === "/"}
            id={item.id}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                isActive
                  ? "bg-gradient-to-r from-[#4f46e5] to-[#06b6d4] text-white shadow-lg"
                  : "text-[#94a3b8] hover:text-[#E6EEF8] hover:bg-slate-800/30"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}