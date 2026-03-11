export interface Email {
  id: string;
  subject: string;
  sender_email: string;
  sender_name: string;
  snippet: string;
  body_text: string | null;
  body_html: string;
  received_at: string;
  is_read: boolean;
  is_archived: boolean;
}

export type ActionType = 'archive' | 'delete' | 'mark_read' | 'mark_unread';
