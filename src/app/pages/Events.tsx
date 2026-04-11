import { useMemo, useState } from "react";
import { Plus, Edit2, Trash2, UserPlus, Search } from "lucide-react";
import { toast } from "sonner";
import { EventModal } from "../components/events/EventModal";
import { RegisterModal } from "../components/events/RegisterModal";
import { Confetti } from "../components/effects/Confetti";
import { useOutletContext } from "react-router";
import { useAppData } from "../lib/AppDataContext";
import { Event } from "../lib/types";

export function Events() {
  const { searchQuery } = useOutletContext<{ searchQuery: string }>();
  const { events, createEvent, updateEvent, deleteEvent, createParticipant } = useAppData();
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [registeringEvent, setRegisteringEvent] = useState<Event | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);

  const filteredEvents = useMemo(() => {
    return searchQuery
      ? events.filter((event) =>
          event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          event.category.toLowerCase().includes(searchQuery.toLowerCase())
        )
      : events;
  }, [events, searchQuery]);

  const handleCreate = async (data: Omit<Event, "id">) => {
    try {
      await createEvent(data);
      setIsCreating(false);
      toast.success("Event created successfully!");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to create event.");
    }
  };

  const handleUpdate = async (id: string, data: Omit<Event, "id">) => {
    try {
      await updateEvent(id, data);
      setEditingEvent(null);
      toast.success("Event updated successfully!");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to update event.");
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Are you sure you want to delete "${title}"?`)) {
      return;
    }

    try {
      await deleteEvent(id);
      toast.success("Event deleted");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to delete event.");
    }
  };

  const handleRegister = async (name: string, email: string) => {
    if (!registeringEvent) {
      return;
    }

    if (registeringEvent.participantsCount >= registeringEvent.capacity) {
      toast.error("Event is at full capacity!");
      return;
    }

    try {
      const result = await createParticipant({
        name,
        email,
        eventId: registeringEvent.id,
        registeredAt: new Date().toISOString(),
        status: "confirmed",
      });

      setRegisteringEvent(null);
      setShowConfetti(true);
      toast.success("Registration successful!");
      setTimeout(() => setShowConfetti(false), 3000);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to register participant.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#E6EEF8] mb-2">Events</h1>
          <p className="text-[#94a3b8]">
            {filteredEvents.length} event{filteredEvents.length !== 1 ? "s" : ""} found
          </p>
        </div>
        <button onClick={() => setIsCreating(true)} className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#4f46e5] to-[#06b6d4] text-white font-medium rounded-lg hover:shadow-lg hover:scale-105 transition-all">
          <Plus className="w-5 h-5" />
          <span>Create Event</span>
        </button>
      </div>

      {filteredEvents.length === 0 ? (
        <div className="bg-[#0b1220] border border-slate-800/50 rounded-xl p-12 text-center">
          <Search className="w-12 h-12 text-[#94a3b8] mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-[#E6EEF8] mb-2">No events found</h3>
          <p className="text-[#94a3b8]">{searchQuery ? "Try a different search term" : "Create your first event to get started"}</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {filteredEvents.map((event) => (
            <EventItem key={event.id} event={event} onEdit={() => setEditingEvent(event)} onDelete={() => handleDelete(event.id, event.title)} onRegister={() => setRegisteringEvent(event)} />
          ))}
        </div>
      )}

      {isCreating && <EventModal onClose={() => setIsCreating(false)} onSave={handleCreate} />}
      {editingEvent && <EventModal event={editingEvent} onClose={() => setEditingEvent(null)} onSave={(data) => handleUpdate(editingEvent.id, data)} />}
      {registeringEvent && <RegisterModal event={registeringEvent} onClose={() => setRegisteringEvent(null)} onRegister={handleRegister} />}
      {showConfetti && <Confetti />}
    </div>
  );
}

interface EventItemProps {
  event: Event;
  onEdit: () => void;
  onDelete: () => void;
  onRegister: () => void;
}

function EventItem({ event, onEdit, onDelete, onRegister }: EventItemProps) {
  const progress = (event.participantsCount / event.capacity) * 100;
  const isFull = event.participantsCount >= event.capacity;
  const statusColors = {
    upcoming: "text-[#06b6d4]",
    ongoing: "text-[#10b981]",
    completed: "text-[#94a3b8]",
  };

  return (
    <div className="bg-[#0b1220] border border-slate-800/50 rounded-xl p-6 hover:border-slate-700 transition-all group">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-lg font-semibold text-[#E6EEF8]">{event.title}</h3>
            <span className={`text-xs font-medium uppercase ${statusColors[event.status]}`}>{event.status}</span>
          </div>
          <p className="text-sm text-[#94a3b8] mb-1">{event.description}</p>
          <div className="flex items-center gap-4 text-sm text-[#94a3b8]">
            <span>{event.date}</span>
            <span>{event.category}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button onClick={onRegister} disabled={isFull} className="p-2 text-[#10b981] hover:bg-slate-800/50 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed" title="Register participant">
            <UserPlus className="w-5 h-5" />
          </button>
          <button onClick={onEdit} className="p-2 text-[#06b6d4] hover:bg-slate-800/50 rounded-lg transition-colors" title="Edit event">
            <Edit2 className="w-5 h-5" />
          </button>
          <button onClick={onDelete} className="p-2 text-[#ef4444] hover:bg-slate-800/50 rounded-lg transition-colors" title="Delete event">
            <Trash2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-[#94a3b8]">{event.participantsCount} / {event.capacity} participants</span>
          <span className="text-[#E6EEF8] font-medium">{progress.toFixed(0)}%</span>
        </div>
        <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-[#4f46e5] to-[#06b6d4] transition-all duration-500" style={{ width: `${progress}%` }} />
        </div>
      </div>
    </div>
  );
}
