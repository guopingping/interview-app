export type Priority = 'low' | 'normal' | 'high';
export type Status = 'open' | 'processing' | 'closed';

export interface Ticket {
  id: number;
  title: string;
  detail: string;
  priority: Priority;
  status: Status;
  assignee: string | null;
  created_at: string;
  updated_at: string;
}

export interface TicketStats {
  open: number;
  processing: number;
  closed: number;
  total: number;
  highOpen: number;
}
