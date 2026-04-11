import { useAppData } from "../../lib/AppDataContext";
import { Participant } from "../../lib/types";
import { X, Mail, Calendar, Tag } from "lucide-react";

interface ParticipantViewModalProps {
  participant: Participant;
  onClose: () => void;
}

export function ParticipantViewModal({ participant, onClose }: ParticipantViewModalProps) {
  const { events } = useAppData();
  const event = events.find((item) => item.id === participant.eventId);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative bg-[#0b1220] border border-slate-800/50 rounded-xl p-6 w-full max-w-md animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-[#E6EEF8]">
            Participant Details
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-800/50 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-[#94a3b8]" />
          </button>
        </div>

        <div className="space-y-6">
          <div>
            <h3 className="text-2xl font-semibold text-[#E6EEF8] mb-1">
              {participant.name}
            </h3>
            <div className="flex items-center gap-2 text-sm text-[#94a3b8]">
              <Mail className="w-4 h-4" />
              <span>{participant.email}</span>
            </div>
          </div>

          <div className="space-y-4 p-4 bg-slate-800/30 rounded-lg">
            <div className="flex items-start gap-3">
              <Tag className="w-5 h-5 text-[#06b6d4] mt-0.5" />
              <div className="flex-1">
                <div className="text-xs text-[#94a3b8] mb-1">Event</div>
                <div className="text-[#E6EEF8] font-medium">{event?.title || "Unknown Event"}</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Calendar className="w-5 h-5 text-[#10b981] mt-0.5" />
              <div className="flex-1">
                <div className="text-xs text-[#94a3b8] mb-1">Registered On</div>
                <div className="text-[#E6EEF8]">
                  {new Date(participant.registeredAt).toLocaleDateString("en-US", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-5 h-5 rounded-full bg-gradient-to-br from-[#4f46e5] to-[#06b6d4] mt-0.5" />
              <div className="flex-1">
                <div className="text-xs text-[#94a3b8] mb-1">Status</div>
                <div className="text-[#E6EEF8] capitalize">{participant.status}</div>
              </div>
            </div>
          </div>

          {event && (
            <div className="p-4 bg-slate-800/30 rounded-lg border border-slate-700/50">
              <div className="text-xs text-[#94a3b8] mb-2">Event Details</div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#94a3b8]">Date:</span>
                  <span className="text-[#E6EEF8]">{event.date}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#94a3b8]">Category:</span>
                  <span className="text-[#E6EEF8]">{event.category}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#94a3b8]">Capacity:</span>
                  <span className="text-[#E6EEF8]">
                    {event.participantsCount}/{event.capacity}
                  </span>
                </div>
              </div>
            </div>
          )}

          <button
            onClick={onClose}
            className="w-full px-4 py-2 bg-slate-800/50 hover:bg-slate-800/70 text-[#E6EEF8] rounded-lg transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
