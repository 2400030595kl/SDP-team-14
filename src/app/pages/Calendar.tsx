import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "motion/react";
import { useAppData } from "../lib/AppDataContext";

export function Calendar() {
  const { events } = useAppData();
  const [currentDate, setCurrentDate] = useState(new Date(2026, 2, 1));

  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();
  const monthName = currentDate.toLocaleDateString("en-US", { month: "long", year: "numeric" });

  const prevMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
  const nextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));

  const getEventsForDay = (day: number) => {
    const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    return events.filter((event) => event.date === dateStr);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#E6EEF8] mb-2">Calendar</h1>
          <p className="text-[#94a3b8]">View all events in calendar format</p>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={prevMonth} className="p-2 text-[#94a3b8] hover:text-[#E6EEF8] hover:bg-slate-800/50 rounded-lg transition-colors"><ChevronLeft className="w-5 h-5" /></button>
          <div className="text-lg font-semibold text-[#E6EEF8] min-w-[200px] text-center">{monthName}</div>
          <button onClick={nextMonth} className="p-2 text-[#94a3b8] hover:text-[#E6EEF8] hover:bg-slate-800/50 rounded-lg transition-colors"><ChevronRight className="w-5 h-5" /></button>
        </div>
      </div>

      <motion.div key={monthName} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className="bg-[#0b1220] border border-slate-800/50 rounded-xl p-6">
        <div className="grid grid-cols-7 gap-4 mb-4">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => <div key={day} className="text-center text-sm font-semibold text-[#94a3b8]">{day}</div>)}
        </div>

        <div className="grid grid-cols-7 gap-4">
          {Array.from({ length: firstDayOfMonth }).map((_, index) => <div key={`empty-${index}`} />)}
          {Array.from({ length: daysInMonth }).map((_, index) => {
            const day = index + 1;
            const dayEvents = getEventsForDay(day);
            return (
              <div key={day} className="min-h-[100px] p-3 rounded-lg border border-slate-800/50 bg-slate-800/20 hover:bg-slate-800/40 transition-all">
                <div className="text-sm font-semibold mb-2 text-[#E6EEF8]">{day}</div>
                <div className="space-y-1">
                  {dayEvents.map((event) => (
                    <div key={event.id} className="text-xs p-1.5 bg-gradient-to-r from-[#4f46e5]/20 to-[#06b6d4]/20 text-[#E6EEF8] rounded truncate" title={event.title}>{event.title}</div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>

      <div className="bg-[#0b1220] border border-slate-800/50 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-[#E6EEF8] mb-4">Upcoming This Week</h3>
        <div className="grid grid-cols-7 gap-3">
          {Array.from({ length: 7 }).map((_, index) => {
            const date = new Date();
            date.setDate(date.getDate() + index);
            const dateStr = date.toISOString().split("T")[0];
            const dayEvents = events.filter((event) => event.date === dateStr);

            return (
              <div key={index} className="p-3 bg-slate-800/30 rounded-lg text-center hover:bg-slate-800/50 transition-colors">
                <div className="text-xs text-[#94a3b8] mb-1">{date.toLocaleDateString("en-US", { weekday: "short" })}</div>
                <div className="text-lg font-semibold text-[#E6EEF8] mb-2">{date.getDate()}</div>
                <div className="text-xs text-[#06b6d4]">{dayEvents.length} event{dayEvents.length !== 1 ? "s" : ""}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
