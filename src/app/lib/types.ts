export interface Event {
  id: string;
  title: string;
  date: string;
  category: string;
  description: string;
  participantsCount: number;
  capacity: number;
  status: "upcoming" | "ongoing" | "completed";
}

export interface Participant {
  id: string;
  name: string;
  email: string;
  eventId: string;
  registeredAt: string;
  status: "confirmed" | "pending" | "cancelled";
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: "admin" | "student";
}

export interface Stats {
  totalEvents: number;
  upcomingEvents: number;
  totalParticipants: number;
  confirmedParticipants: number;
}
