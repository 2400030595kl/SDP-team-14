import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from "recharts";
import { TrendingUp, Users, Calendar, Award } from "lucide-react";
import { motion } from "motion/react";
import { useAppData } from "../lib/AppDataContext";

export function Reports() {
  const { events, stats } = useAppData();

  const monthlyData = [
    { month: "Jan", registrations: 45 },
    { month: "Feb", registrations: 78 },
    { month: "Mar", registrations: 62 },
    { month: "Apr", registrations: 89 },
    { month: "May", registrations: 71 },
    { month: "Jun", registrations: 95 },
  ];

  const statusData = [
    { name: "Upcoming", value: events.filter((event) => event.status === "upcoming").length },
    { name: "Ongoing", value: events.filter((event) => event.status === "ongoing").length },
    { name: "Completed", value: events.filter((event) => event.status === "completed").length },
  ];

  const categoryPerformance = events.reduce((acc, event) => {
    const existing = acc.find((item) => item.category === event.category);
    if (existing) {
      existing.events += 1;
      existing.participants += event.participantsCount;
    } else {
      acc.push({ category: event.category, events: 1, participants: event.participantsCount });
    }
    return acc;
  }, [] as { category: string; events: number; participants: number }[]);

  const topCategory = [...categoryPerformance].sort((left, right) => right.participants - left.participants)[0]?.category || "Technical";
  const averageAttendance = events.length ? Math.round(events.reduce((total, event) => total + event.participantsCount / event.capacity, 0) / events.length * 100) : 0;
  const COLORS = ["#4f46e5", "#06b6d4", "#10b981", "#f59e0b", "#8b5cf6"];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-[#E6EEF8] mb-2">Reports & Analytics</h1>
        <p className="text-[#94a3b8]">Comprehensive insights into your events</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard icon={Calendar} label="Total Events" value={stats.totalEvents.toString()} change="Live" positive delay={0} />
        <MetricCard icon={Users} label="Total Participants" value={stats.totalParticipants.toString()} change="Live" positive delay={0.1} />
        <MetricCard icon={TrendingUp} label="Avg. Attendance" value={`${averageAttendance}%`} change="Calculated" positive delay={0.2} />
        <MetricCard icon={Award} label="Top Category" value={topCategory} change="By registrations" positive delay={0.3} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }} className="bg-[#0b1220] border border-slate-800/50 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-[#E6EEF8] mb-4">Monthly Registration Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
              <YAxis stroke="#94a3b8" fontSize={12} />
              <Tooltip contentStyle={{ backgroundColor: "#0b1220", border: "1px solid #334155", borderRadius: "8px", color: "#E6EEF8" }} />
              <Line type="monotone" dataKey="registrations" stroke="url(#lineGradient)" strokeWidth={3} dot={{ fill: "#4f46e5", r: 4 }} animationDuration={800} />
              <defs>
                <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#4f46e5" />
                  <stop offset="100%" stopColor="#06b6d4" />
                </linearGradient>
              </defs>
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.5 }} className="bg-[#0b1220] border border-slate-800/50 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-[#E6EEF8] mb-4">Event Status Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={statusData} cx="50%" cy="50%" labelLine={false} label={({ name, value }) => `${name}: ${value}`} outerRadius={100} fill="#8884d8" dataKey="value" animationDuration={700}>
                {statusData.map((entry, index) => <Cell key={`cell-${entry.name}`} fill={COLORS[index]} />)}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: "#0b1220", border: "1px solid #334155", borderRadius: "8px", color: "#E6EEF8" }} />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.6 }} className="bg-[#0b1220] border border-slate-800/50 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-[#E6EEF8] mb-4">Category Performance</h3>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={categoryPerformance}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="category" stroke="#94a3b8" fontSize={12} />
            <YAxis stroke="#94a3b8" fontSize={12} />
            <Tooltip contentStyle={{ backgroundColor: "#0b1220", border: "1px solid #334155", borderRadius: "8px", color: "#E6EEF8" }} />
            <Legend />
            <Bar dataKey="events" fill="#4f46e5" radius={[8, 8, 0, 0]} animationDuration={800} />
            <Bar dataKey="participants" fill="#06b6d4" radius={[8, 8, 0, 0]} animationDuration={800} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.7 }} className="bg-[#0b1220] border border-slate-800/50 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-[#E6EEF8] mb-4">Event Participation Rates</h3>
        <div className="space-y-4">
          {events.slice(0, 5).map((event, index) => {
            const rate = (event.participantsCount / event.capacity) * 100;
            return (
              <div key={event.id}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[#E6EEF8]">{event.title}</span>
                  <span className="text-[#94a3b8] text-sm">{rate.toFixed(0)}%</span>
                </div>
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${rate}%` }} transition={{ duration: 0.8, delay: 0.8 + index * 0.1 }} className="h-full" style={{ background: `linear-gradient(90deg, ${COLORS[index % COLORS.length]}, ${COLORS[(index + 1) % COLORS.length]})` }} />
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}

interface MetricCardProps {
  icon: React.ElementType;
  label: string;
  value: string;
  change: string;
  positive: boolean;
  delay: number;
}

function MetricCard({ icon: Icon, label, value, change, positive, delay }: MetricCardProps) {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4, delay }} className="bg-[#0b1220] border border-slate-800/50 rounded-xl p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="p-3 bg-gradient-to-br from-[#4f46e5] to-[#06b6d4] rounded-lg">
          <Icon className="w-5 h-5 text-white" />
        </div>
        <span className={`text-sm font-medium ${positive ? "text-[#10b981]" : "text-[#ef4444]"}`}>{change}</span>
      </div>
      <div className="text-2xl font-bold text-[#E6EEF8] mb-1">{value}</div>
      <div className="text-sm text-[#94a3b8]">{label}</div>
    </motion.div>
  );
}
