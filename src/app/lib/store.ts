export interface Event {
  id: string;
  title: string;
  date: string;
  category: string;
  description: string;
  participantsCount: number;
  capacity: number;
  status: 'upcoming' | 'ongoing' | 'completed';
}

export interface Participant {
  id: string;
  name: string;
  email: string;
  eventId: string;
  registeredAt: string;
  status: 'confirmed' | 'pending' | 'cancelled';
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'student';
}

// Mock data
let events: Event[] = [
  {
    id: '1',
    title: 'React Workshop',
    date: '2026-03-15',
    category: 'Technical',
    description: 'Learn advanced React patterns and best practices',
    participantsCount: 24,
    capacity: 30,
    status: 'upcoming'
  },
  {
    id: '2',
    title: 'Career Fair 2026',
    date: '2026-03-20',
    category: 'Career',
    description: 'Meet with top employers and explore opportunities',
    participantsCount: 150,
    capacity: 200,
    status: 'upcoming'
  },
  {
    id: '3',
    title: 'Hackathon Finals',
    date: '2026-02-28',
    category: 'Competition',
    description: '24-hour coding competition with amazing prizes',
    participantsCount: 48,
    capacity: 50,
    status: 'ongoing'
  },
  {
    id: '4',
    title: 'AI/ML Seminar',
    date: '2026-04-10',
    category: 'Technical',
    description: 'Explore the latest in AI and Machine Learning',
    participantsCount: 35,
    capacity: 40,
    status: 'upcoming'
  },
  {
    id: '5',
    title: 'Leadership Summit',
    date: '2026-02-20',
    category: 'Development',
    description: 'Develop your leadership and communication skills',
    participantsCount: 60,
    capacity: 60,
    status: 'completed'
  },
];

let participants: Participant[] = [
  { id: '1', name: 'Alice Johnson', email: 'alice@example.com', eventId: '1', registeredAt: '2026-02-10', status: 'confirmed' },
  { id: '2', name: 'Bob Smith', email: 'bob@example.com', eventId: '1', registeredAt: '2026-02-11', status: 'confirmed' },
  { id: '3', name: 'Carol Williams', email: 'carol@example.com', eventId: '2', registeredAt: '2026-02-12', status: 'pending' },
  { id: '4', name: 'David Brown', email: 'david@example.com', eventId: '3', registeredAt: '2026-02-13', status: 'confirmed' },
  { id: '5', name: 'Emma Davis', email: 'emma@example.com', eventId: '1', registeredAt: '2026-02-14', status: 'confirmed' },
  { id: '6', name: 'Frank Miller', email: 'frank@example.com', eventId: '2', registeredAt: '2026-02-15', status: 'confirmed' },
  { id: '7', name: 'Grace Wilson', email: 'grace@example.com', eventId: '4', registeredAt: '2026-02-16', status: 'confirmed' },
  { id: '8', name: 'Henry Moore', email: 'henry@example.com', eventId: '3', registeredAt: '2026-02-17', status: 'pending' },
];

let currentUser: User = {
  id: '1',
  name: 'Admin User',
  email: 'admin@erp.com',
  role: 'admin'
};

// Store API
export const store = {
  // User
  getCurrentUser: () => currentUser,
  setCurrentUser: (user: User) => {
    currentUser = user;
  },
  
  // Events
  getEvents: () => events,
  getEvent: (id: string) => events.find(e => e.id === id),
  createEvent: (event: Omit<Event, 'id'>) => {
    const newEvent = { ...event, id: Date.now().toString() };
    events.push(newEvent);
    return newEvent;
  },
  updateEvent: (id: string, data: Partial<Event>) => {
    const index = events.findIndex(e => e.id === id);
    if (index !== -1) {
      events[index] = { ...events[index], ...data };
      return events[index];
    }
    return null;
  },
  deleteEvent: (id: string) => {
    events = events.filter(e => e.id !== id);
  },
  
  // Participants
  getParticipants: () => participants,
  getParticipantsByEvent: (eventId: string) => 
    participants.filter(p => p.eventId === eventId),
  createParticipant: (participant: Omit<Participant, 'id'>) => {
    const newParticipant = { ...participant, id: Date.now().toString() };
    participants.push(newParticipant);
    
    // Update event participant count
    const event = events.find(e => e.id === participant.eventId);
    if (event) {
      event.participantsCount++;
    }
    
    return newParticipant;
  },
  deleteParticipant: (id: string) => {
    const participant = participants.find(p => p.id === id);
    if (participant) {
      const event = events.find(e => e.id === participant.eventId);
      if (event && event.participantsCount > 0) {
        event.participantsCount--;
      }
    }
    participants = participants.filter(p => p.id !== id);
  },
  
  // Statistics
  getStats: () => ({
    totalEvents: events.length,
    upcomingEvents: events.filter(e => e.status === 'upcoming').length,
    totalParticipants: participants.length,
    confirmedParticipants: participants.filter(p => p.status === 'confirmed').length,
  }),
};
