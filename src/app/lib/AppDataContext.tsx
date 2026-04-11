import { createContext, useContext, useEffect, useState } from "react";
import { api, LoginResponse, RegistrationResponse } from "./api";
import { Event, Participant, Stats, User } from "./types";

interface AppDataContextValue {
  currentUser: User | null;
  events: Event[];
  participants: Participant[];
  stats: Stats;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<LoginResponse>;
  logout: () => void;
  refreshData: () => Promise<void>;
  createEvent: (event: Omit<Event, "id">) => Promise<void>;
  updateEvent: (id: string, event: Omit<Event, "id">) => Promise<void>;
  deleteEvent: (id: string) => Promise<void>;
  createParticipant: (participant: Omit<Participant, "id">) => Promise<RegistrationResponse>;
  deleteParticipant: (id: string) => Promise<void>;
}

const defaultStats: Stats = {
  totalEvents: 0,
  upcomingEvents: 0,
  totalParticipants: 0,
  confirmedParticipants: 0,
};

const AppDataContext = createContext<AppDataContextValue | null>(null);
const STORAGE_KEY = "erp-current-user";

export function AppDataProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [events, setEvents] = useState<Event[]>([]);
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [stats, setStats] = useState<Stats>(defaultStats);
  const [isLoading, setIsLoading] = useState(true);

  const refreshData = async () => {
    const [nextEvents, nextParticipants, nextStats] = await Promise.all([
      api.getEvents(),
      api.getParticipants(),
      api.getStats(),
    ]);

    setEvents(nextEvents);
    setParticipants(nextParticipants);
    setStats(nextStats);
  };

  useEffect(() => {
    const rawUser = localStorage.getItem(STORAGE_KEY);
    if (rawUser) {
      setCurrentUser(JSON.parse(rawUser));
    }

    refreshData()
      .catch((error) => {
        console.error(error);
      })
      .finally(() => setIsLoading(false));
  }, []);

  const login = async (email: string, password: string) => {
    const result = await api.login(email, password);
    const { user } = result;
    setCurrentUser(user);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    return result;
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem(STORAGE_KEY);
  };

  const createEvent = async (event: Omit<Event, "id">) => {
    await api.createEvent(event);
    await refreshData();
  };

  const updateEvent = async (id: string, event: Omit<Event, "id">) => {
    await api.updateEvent(id, event);
    await refreshData();
  };

  const deleteEvent = async (id: string) => {
    await api.deleteEvent(id);
    await refreshData();
  };

  const createParticipant = async (participant: Omit<Participant, "id">) => {
    const result = await api.createParticipant(participant);
    await refreshData();
    return result;
  };

  const deleteParticipant = async (id: string) => {
    await api.deleteParticipant(id);
    await refreshData();
  };

  return (
    <AppDataContext.Provider
      value={{
        currentUser,
        events,
        participants,
        stats,
        isLoading,
        login,
        logout,
        refreshData,
        createEvent,
        updateEvent,
        deleteEvent,
        createParticipant,
        deleteParticipant,
      }}
    >
      {children}
    </AppDataContext.Provider>
  );
}

export function useAppData() {
  const context = useContext(AppDataContext);

  if (!context) {
    throw new Error("useAppData must be used within an AppDataProvider.");
  }

  return context;
}
