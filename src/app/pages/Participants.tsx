import { useMemo, useState } from "react";
import { Download, Eye, Trash2, Filter } from "lucide-react";
import { toast } from "sonner";
import { ParticipantViewModal } from "../components/participants/ParticipantViewModal";
import { useAppData } from "../lib/AppDataContext";
import { Participant } from "../lib/types";

export function Participants() {
  const { participants, events, deleteParticipant } = useAppData();
  const [viewingParticipant, setViewingParticipant] = useState<Participant | null>(null);
  const [filterStatus, setFilterStatus] = useState<"all" | "confirmed" | "pending" | "cancelled">("all");

  const filteredParticipants = useMemo(() => {
    return filterStatus === "all" ? participants : participants.filter((participant) => participant.status === filterStatus);
  }, [filterStatus, participants]);

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Remove ${name} from the event?`)) {
      return;
    }

    try {
      await deleteParticipant(id);
      toast.success("Participant removed");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to remove participant.");
    }
  };

  const handleExportCSV = () => {
    const headers = ["Name", "Email", "Event", "Registered At", "Status"];
    const rows = participants.map((participant) => {
      const event = events.find((item) => item.id === participant.eventId);
      return [participant.name, participant.email, event?.title || "Unknown", new Date(participant.registeredAt).toLocaleDateString(), participant.status];
    });

    const csv = [headers.join(","), ...rows.map((row) => row.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "participants.csv";
    anchor.click();
    URL.revokeObjectURL(url);
    toast.success("CSV exported successfully!");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#E6EEF8] mb-2">Participants</h1>
          <p className="text-[#94a3b8]">{filteredParticipants.length} participant{filteredParticipants.length !== 1 ? "s" : ""}</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-2 bg-[#0b1220] border border-slate-800/50 rounded-lg">
            <Filter className="w-4 h-4 text-[#94a3b8]" />
            <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value as typeof filterStatus)} className="bg-transparent text-sm text-[#E6EEF8] focus:outline-none">
              <option value="all">All Status</option>
              <option value="confirmed">Confirmed</option>
              <option value="pending">Pending</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
          <button onClick={handleExportCSV} className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#4f46e5] to-[#06b6d4] text-white font-medium rounded-lg hover:shadow-lg hover:scale-105 transition-all">
            <Download className="w-5 h-5" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      <div className="bg-[#0b1220] border border-slate-800/50 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-800/50">
                <th className="px-6 py-4 text-left text-sm font-semibold text-[#E6EEF8]">Name</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-[#E6EEF8]">Email</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-[#E6EEF8]">Event</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-[#E6EEF8]">Registered</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-[#E6EEF8]">Status</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-[#E6EEF8]">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredParticipants.map((participant) => {
                const event = events.find((item) => item.id === participant.eventId);
                return (
                  <tr key={participant.id} className="border-b border-slate-800/50 hover:bg-slate-800/30 transition-colors">
                    <td className="px-6 py-4 text-[#E6EEF8]">{participant.name}</td>
                    <td className="px-6 py-4 text-[#94a3b8] text-sm">{participant.email}</td>
                    <td className="px-6 py-4 text-[#E6EEF8] text-sm">{event?.title || "Unknown"}</td>
                    <td className="px-6 py-4 text-[#94a3b8] text-sm">{new Date(participant.registeredAt).toLocaleDateString()}</td>
                    <td className="px-6 py-4"><StatusBadge status={participant.status} /></td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button onClick={() => setViewingParticipant(participant)} className="p-2 text-[#06b6d4] hover:bg-slate-800/50 rounded-lg transition-colors" title="View details">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button onClick={() => handleDelete(participant.id, participant.name)} className="p-2 text-[#ef4444] hover:bg-slate-800/50 rounded-lg transition-colors" title="Remove participant">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {viewingParticipant && <ParticipantViewModal participant={viewingParticipant} onClose={() => setViewingParticipant(null)} />}
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const colors = {
    confirmed: "bg-[#10b981]/10 text-[#10b981] border-[#10b981]/20",
    pending: "bg-[#f59e0b]/10 text-[#f59e0b] border-[#f59e0b]/20",
    cancelled: "bg-[#ef4444]/10 text-[#ef4444] border-[#ef4444]/20",
  };

  return <span className={`inline-flex px-2 py-1 text-xs font-medium border rounded ${colors[status as keyof typeof colors]}`}>{status}</span>;
}
