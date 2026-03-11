import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Email, ActionType } from '../lib/types';

// Mock API endpoint for demonstration if backend is not running
const API_URL = 'http://localhost:3002/api';

const MOCK_DATA = Array.from({ length: 50 }).map((_, i) => ({
    id: `email-${i}`,
    subject: `High-Performance Email Architecture Discussion ${i}`,
    sender_name: `Engineer ${i}`,
    sender_email: `engineer${i}@antigravity.corp`,
    snippet: 'Hey, I wanted to discuss the new TanStack Query implementation and how it enables 0ms perceived latency...',
    body_text: 'Hey, I wanted to discuss the new TanStack Query implementation and how it enables 0ms perceived latency. We should review the mutation logic.',
    body_html: '<p>Hey, I wanted to discuss the new <strong>TanStack Query</strong> implementation and how it enables 0ms perceived latency. We should review the mutation logic.</p>',
    received_at: new Date(Date.now() - i * 1000 * 60 * 60).toISOString(),
    is_read: i > 5,
    is_archived: false,
}));

export function useEmails(folder: string = 'inbox') {
  return useQuery<Email[]>({
    queryKey: ['emails', folder],
    queryFn: async () => {
      try {
        const res = await fetch(`${API_URL}/emails?folder=${folder}`);
        if (!res.ok) throw new Error('API failed');
        return res.json();
      } catch (e) {
        // Fallback to mock data to demonstrate functionality without backend
        return new Promise<Email[]>((resolve) => {
            setTimeout(() => {
                resolve(MOCK_DATA.filter(e => folder === 'archived' ? e.is_archived : !e.is_archived));
            }, 600);
        });
      }
    },
  });
}

export function useEmailAction() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, action, folder: _folder }: { id: string, action: ActionType, folder: string }) => {
      // API Call logic
      try {
        await fetch(`${API_URL}/emails/${id}/${action}`, { method: 'POST' });
      } catch (e) {
        // Mock success
        return new Promise(resolve => setTimeout(resolve, 300));
      }
    },
    onMutate: async ({ id, action, folder }) => {
      // Cancel any outgoing refetches
      await queryClient.cancelQueries({ queryKey: ['emails', folder] });
      // Snapshot the previous value
      const previousEmails = queryClient.getQueryData<Email[]>(['emails', folder]);

      // Optimistically update to the new value
      queryClient.setQueryData<Email[]>(['emails', folder], (old) => {
        if (!old) return [];
        if (action === 'archive' || action === 'delete') {
            return old.filter(email => email.id !== id);
        }
        if (action === 'mark_read') {
            return old.map(email => email.id === id ? { ...email, is_read: true } : email);
        }
        return old;
      });

      // Return a context object with the snapshotted value
      return { previousEmails, folder };
    },
    onError: (_err, _newTodo, context) => {
      if (context?.previousEmails) {
        queryClient.setQueryData(['emails', context.folder], context.previousEmails);
      }
    },
    onSettled: (_data, _error, _variables, context) => {
      if (context) {
          queryClient.invalidateQueries({ queryKey: ['emails', context.folder] });
      }
    },
  });
}
