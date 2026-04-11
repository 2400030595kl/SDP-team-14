import { Event, Participant, Stats, User } from "./types";

const JSON_HEADERS = {
  "Content-Type": "application/json",
};

export interface RegistrationEmailStatus {
  attempted: boolean;
  sent: boolean;
  message: string;
}

export interface LoginResponse {
  user: User;
  email: RegistrationEmailStatus;
}

export interface RegistrationResponse {
  participant: Participant;
  email: RegistrationEmailStatus;
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(path, init);

  if (!response.ok) {
    const payload = await response.json().catch(() => ({ message: "Request failed." }));
    throw new Error(payload.message || "Request failed.");
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}

export const api = {
  login: (email: string, password: string) =>
    request<LoginResponse>("/api/auth/login", {
      method: "POST",
      headers: JSON_HEADERS,
      body: JSON.stringify({ email, password }),
    }),

  getEvents: () => request<Event[]>("/api/events"),
  createEvent: (event: Omit<Event, "id">) =>
    request<Event>("/api/events", {
      method: "POST",
      headers: JSON_HEADERS,
      body: JSON.stringify(event),
    }),
  updateEvent: (id: string, event: Omit<Event, "id">) =>
    request<Event>(`/api/events/${id}`, {
      method: "PUT",
      headers: JSON_HEADERS,
      body: JSON.stringify(event),
    }),
  deleteEvent: (id: string) =>
    request<{ success: boolean }>(`/api/events/${id}`, {
      method: "DELETE",
    }),

  getParticipants: () => request<Participant[]>("/api/participants"),
  createParticipant: (participant: Omit<Participant, "id">) =>
    request<RegistrationResponse>("/api/participants", {
      method: "POST",
      headers: JSON_HEADERS,
      body: JSON.stringify(participant),
    }),
  deleteParticipant: (id: string) =>
    request<{ success: boolean }>(`/api/participants/${id}`, {
      method: "DELETE",
    }),

  getStats: () => request<Stats>("/api/stats"),
};
