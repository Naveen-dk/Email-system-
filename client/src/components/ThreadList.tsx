import { useVirtualizer } from '@tanstack/react-virtual';
import { useRef } from 'react';
import { Email } from '../lib/types';
import { clsx } from 'clsx';
import { Star } from 'lucide-react';

interface ThreadListProps {
  emails: Email[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export function ThreadList({ emails, selectedId, onSelect }: ThreadListProps) {
  const parentRef = useRef<HTMLDivElement>(null);

  const virtualizer = useVirtualizer({
    count: emails.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 100, // Approximate row height
    overscan: 5,
  });

  if (emails.length === 0) {
      return <div className="p-8 text-center text-gray-500">No messages found.</div>;
  }

  return (
    <div ref={parentRef} className="h-full overflow-y-auto">
      <div
        className="relative w-full"
        style={{ height: `${virtualizer.getTotalSize()}px` }}
      >
        {virtualizer.getVirtualItems().map((virtualItem) => {
          const email = emails[virtualItem.index];
          const isSelected = email.id === selectedId;

          return (
            <div
              key={email.id}
              className={clsx(
                "absolute top-0 left-0 w-full px-4 py-3 border-b border-gray-100 cursor-pointer transition-colors group",
                isSelected ? "bg-[#c2e7ff] hover:bg-[#b0defc]" : "hover:bg-gray-50/80 bg-surface",
                !email.is_read ? "font-semibold" : "text-gray-600 font-normal"
              )}
              style={{
                height: `${virtualItem.size}px`,
                transform: `translateY(${virtualItem.start}px)`,
              }}
              onClick={() => onSelect(email.id)}
            >
              <div className="flex justify-between items-start mb-1">
                <span className={clsx("truncate text-[15px] max-w-[80%]", !email.is_read ? "text-[#202124]" : "text-[#5f6368]")}>
                  {email.sender_name}
                </span>
                <span className="text-xs text-gray-500 whitespace-nowrap ml-2">
                  {new Date(email.received_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <span className={clsx("text-sm truncate flex-1", !email.is_read ? "text-[#202124]" : "text-[#5f6368]")}>
                  {email.subject}
                </span>
              </div>
              <div className="text-sm text-gray-500 truncate flex items-center pr-6 mt-[2px]">
                 <span className="truncate w-full block">{email.snippet}</span>
                 {/* Quick Action icons appear on hover */}
                 <div className="absolute right-4 hidden group-hover:flex space-x-2 bg-surface backdrop-blur-sm -mt-4 p-1 rounded-lg border border-gray-200">
                    <button className="p-1 hover:bg-gray-100 rounded text-gray-400 hover:text-gray-700" title="Archive"><Star className="w-4 h-4"/></button>
                 </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
