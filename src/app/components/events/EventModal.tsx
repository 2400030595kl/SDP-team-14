import { useState } from "react";
import { X } from "lucide-react";
import { Event } from "../../lib/types";

interface EventModalProps {
  event?: Event;
  onClose: () => void;
  onSave: (data: Omit<Event, "id">) => void;
}

export function EventModal({ event, onClose, onSave }: EventModalProps) {
  const [formData, setFormData] = useState({
    title: event?.title || "",
    date: event?.date || "",
    category: event?.category || "Technical",
    description: event?.description || "",
    capacity: event?.capacity || 30,
    participantsCount: event?.participantsCount || 0,
    status: event?.status || ("upcoming" as const),
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) {
      newErrors.title = "Title is required";
    }

    if (!formData.date) {
      newErrors.date = "Date is required";
    }

    if (formData.capacity < 1) {
      newErrors.capacity = "Capacity must be at least 1";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validate()) {
      onSave(formData);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative bg-[#0b1220] border border-slate-800/50 rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-[#E6EEF8]">
            {event ? "Edit Event" : "Create New Event"}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-800/50 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-[#94a3b8]" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#E6EEF8] mb-2">
              Event Title *
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-2 bg-slate-800/50 border border-slate-700/50 rounded-lg text-[#E6EEF8] placeholder:text-[#94a3b8] focus:outline-none focus:border-[#4f46e5] transition-colors"
              placeholder="Enter event title"
            />
            {errors.title && (
              <p className="mt-1 text-xs text-[#ef4444]">{errors.title}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#E6EEF8] mb-2">
                Date *
              </label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full px-4 py-2 bg-slate-800/50 border border-slate-700/50 rounded-lg text-[#E6EEF8] focus:outline-none focus:border-[#4f46e5] transition-colors"
              />
              {errors.date && (
                <p className="mt-1 text-xs text-[#ef4444]">{errors.date}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-[#E6EEF8] mb-2">
                Category
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-4 py-2 bg-slate-800/50 border border-slate-700/50 rounded-lg text-[#E6EEF8] focus:outline-none focus:border-[#4f46e5] transition-colors"
              >
                <option value="Technical">Technical</option>
                <option value="Career">Career</option>
                <option value="Competition">Competition</option>
                <option value="Development">Development</option>
                <option value="Workshop">Workshop</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#E6EEF8] mb-2">
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
              className="w-full px-4 py-2 bg-slate-800/50 border border-slate-700/50 rounded-lg text-[#E6EEF8] placeholder:text-[#94a3b8] focus:outline-none focus:border-[#4f46e5] transition-colors resize-none"
              placeholder="Enter event description"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#E6EEF8] mb-2">
                Capacity *
              </label>
              <input
                type="number"
                min="1"
                value={formData.capacity}
                onChange={(e) => setFormData({ ...formData, capacity: parseInt(e.target.value, 10) || 0 })}
                className="w-full px-4 py-2 bg-slate-800/50 border border-slate-700/50 rounded-lg text-[#E6EEF8] focus:outline-none focus:border-[#4f46e5] transition-colors"
              />
              {errors.capacity && (
                <p className="mt-1 text-xs text-[#ef4444]">{errors.capacity}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-[#E6EEF8] mb-2">
                Status
              </label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as Event["status"] })}
                className="w-full px-4 py-2 bg-slate-800/50 border border-slate-700/50 rounded-lg text-[#E6EEF8] focus:outline-none focus:border-[#4f46e5] transition-colors"
              >
                <option value="upcoming">Upcoming</option>
                <option value="ongoing">Ongoing</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800/50">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-[#94a3b8] hover:text-[#E6EEF8] hover:bg-slate-800/50 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-gradient-to-r from-[#4f46e5] to-[#06b6d4] text-white font-medium rounded-lg hover:shadow-lg transition-all"
            >
              {event ? "Update Event" : "Create Event"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
