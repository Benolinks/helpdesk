import { create } from 'zustand';
import api from '../services/authAxios';

export type TicketCategory = 'Technical' | 'Billing' | 'General' | 'Account';
export type TicketPriority = 'Low' | 'Medium' | 'High' | 'Critical';
export type TicketStatus =
  | 'Open'
  | 'In Progress'
  | 'On Hold'
  | 'Resolved'
  | 'Closed';

export interface Ticket {
  id: number;
  ticketNumber: string;
  createdByRole: 'admin' | 'user';
  title: string;
  category: TicketCategory;
  status: TicketStatus;
  priority: TicketPriority;
  description: string;
  attachmentName: string | null;
  createdAt: string;
}

export interface NewTicket {
  title: string;
  category: TicketCategory;
  priority: TicketPriority;
  description: string;
  attachment: File | null;
}

interface TicketState {
  tickets: Ticket[];
  isLoading: boolean;
  fetchTickets: () => Promise<void>;
  createTicket: (ticket: NewTicket) => Promise<Ticket>;
}

const ticketStore = create<TicketState>((set) => ({
  tickets: [],
  isLoading: false,

  fetchTickets: async () => {
    set({ isLoading: true });
    try {
      const response = await api.get<Ticket[]>('/api/tickets');
      set({ tickets: response.data });
    } finally {
      set({ isLoading: false });
    }
  },

  createTicket: async (ticket) => {
    await api.get('/sanctum/csrf-cookie');

    const formData = new FormData();
    formData.append('title', ticket.title);
    formData.append('category', ticket.category);
    formData.append('priority', ticket.priority);
    formData.append('description', ticket.description);
    if (ticket.attachment) {
      formData.append('attachment', ticket.attachment);
    }

    const response = await api.post<Ticket>('/api/tickets', formData);
    set((state) => ({ tickets: [response.data, ...state.tickets] }));
    return response.data;
  },
}));

export default ticketStore;