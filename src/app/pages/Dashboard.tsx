import { useMemo } from "react";
import { Calendar as CalendarIcon, Users, TrendingUp, Activity } from "lucide-react";
import { BarChart, Bar, PieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";
import { motion } from "motion/react";
import { useAppData } from "../lib/AppDataContext";

export function Dashboard() {
  const { stats, events } = useAppData();

  const categoryData = useMemo(() => {
    return events.reduce((acc, event) => {
      const existing = acc.find((item) => item.name === event.category);
      if (existing) {
        existing.value += 1;
      } else {
        acc.push({ name: event.category, value: 1 });
      }
      return acc;
    }, [] as { name: string; value: number }[]);
  }, [events]);

  const capacityData = events.slice(0, 5).map((event) => ({
    name: event.title.slice(0, 15),
    participants: event.participantsCount,
    capacity: event.capacity,
  }));

  const COLORS = ["#4f46e5", "#06b6d4", "#10b981", "#f59e0b", "#8b5cf6"];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-[#E6EEF8] mb-2">Dashboard</h1>
        <p className="text-[#94a3b8]">Welcome back! Here's your event overview.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon={CalendarIcon} label="Total Events" value={stats.totalEvents} color="from-[#4f46e5] to-[#06b6d4]" delay={0} />
        <StatCard icon={Activity} label="Upcoming Events" value={stats.upcomingEvents} color="from-[#10b981] to-[#06b6d4]" delay={0.1} />
        <StatCard icon={Users} label="Total Registrations" value={stats.totalParticipants} color="from-[#f59e0b] to-[#ef4444]" delay={0.2} />
        <StatCard icon={TrendingUp} label="Confirmed" value={stats.confirmedParticipants} color="from-[#8b5cf6] to-[#4f46e5]" delay={0.3} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }} className="bg-[#0b1220] border border-slate-800/50 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-[#E6EEF8] mb-4">Event Capacity Overview</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={capacityData}>
              <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} angle={-45} textAnchor="end" height={80} />
              <YAxis stroke="#94a3b8" fontSize={12} />
              <Tooltip contentStyle={{ backgroundColor: "#0b1220", border: "1px solid #334155", borderRadius: "8px", color: "#E6EEF8" }} />
              <Bar dataKey="participants" fill="url(#barGradient)" radius={[8, 8, 0, 0]} animationDuration={800} />
              <Bar dataKey="capacity" fill="#334155" radius={[8, 8, 0, 0]} animationDuration={800} />
              <defs>
                <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4f46e5" />
                  <stop offset="100%" stopColor="#06b6d4" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.5 }} className="bg-[#0b1220] border border-slate-800/50 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-[#E6EEF8] mb-4">Events by Category</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={categoryData} cx="50%" cy="50%" labelLine={false} label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`} outerRadius={100} fill="#8884d8" dataKey="value" animationDuration={700}>
                {categoryData.map((entry, index) => <Cell key={`cell-${entry.name}`} fill={COLORS[index % COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: "#0b1220", border: "1px solid #334155", borderRadius: "8px", color: "#E6EEF8" }} />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.6 }} className="bg-[#0b1220] border border-slate-800/50 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-[#E6EEF8] mb-4">Recent Events</h3>
        <div className="space-y-3">
          {events.slice(0, 5).map((event) => (
            <div key={event.id} className="flex items-center justify-between p-4 bg-slate-800/30 rounded-lg hover:bg-slate-800/50 transition-colors">
              <div className="flex-1">
                <h4 className="text-[#E6EEF8] font-medium">{event.title}</h4>
                <p className="text-sm text-[#94a3b8]">{event.date} | {event.category}</p>
              </div>
              <div className="text-right">
                <div className="text-[#E6EEF8] font-medium">{event.participantsCount}/{event.capacity}</div>
                <div className="text-xs text-[#94a3b8]">participants</div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

interface StatCardProps {
  icon: React.ElementType;
  label: string;
  value: number;
  color: string;
  delay: number;
}

function StatCard({ icon: Icon, label, value, color, delay }: StatCardProps) {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4, delay }} className="bg-[#0b1220] border border-slate-800/50 rounded-xl p-6 hover:shadow-2xl transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 bg-gradient-to-br ${color} rounded-lg`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
      <div className="text-3xl font-bold text-[#E6EEF8] mb-1">{value}</div>
      <div className="text-sm text-[#94a3b8]">{label}</div>
    </motion.div>
  );
}
