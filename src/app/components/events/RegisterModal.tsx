import { useState } from "react";
import { X, UserPlus } from "lucide-react";
import { Event } from "../../lib/types";

interface RegisterModalProps {
  event: Event;
  onClose: () => void;
  onRegister: (name: string, email: string) => void;
}

export function RegisterModal({ event, onClose, onRegister }: RegisterModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Invalid email format";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validate()) {
      onRegister(name, email);
    }
  };

  const spotsLeft = event.capacity - event.participantsCount;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative bg-[#0b1220] border border-slate-800/50 rounded-xl p-6 w-full max-w-md animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-[#E6EEF8]">
            Register for Event
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-800/50 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-[#94a3b8]" />
          </button>
        </div>

        <div className="mb-6 p-4 bg-slate-800/30 rounded-lg">
          <h3 className="font-semibold text-[#E6EEF8] mb-2">{event.title}</h3>
          <div className="text-sm text-[#94a3b8] space-y-1">
            <p>Date: {event.date}</p>
            <p>Category: {event.category}</p>
            <p className={spotsLeft > 10 ? "text-[#10b981]" : "text-[#f59e0b]"}>
              {spotsLeft} spot{spotsLeft !== 1 ? "s" : ""} remaining
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#E6EEF8] mb-2">
              Full Name *
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2 bg-slate-800/50 border border-slate-700/50 rounded-lg text-[#E6EEF8] placeholder:text-[#94a3b8] focus:outline-none focus:border-[#4f46e5] transition-colors"
              placeholder="John Doe"
            />
            {errors.name && (
              <p className="mt-1 text-xs text-[#ef4444]">{errors.name}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-[#E6EEF8] mb-2">
              Email Address *
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 bg-slate-800/50 border border-slate-700/50 rounded-lg text-[#E6EEF8] placeholder:text-[#94a3b8] focus:outline-none focus:border-[#4f46e5] transition-colors"
              placeholder="john@example.com"
            />
            {errors.email && (
              <p className="mt-1 text-xs text-[#ef4444]">{errors.email}</p>
            )}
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
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#4f46e5] to-[#06b6d4] text-white font-medium rounded-lg hover:shadow-lg transition-all"
            >
              <UserPlus className="w-4 h-4" />
              <span>Register</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
