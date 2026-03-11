import { Inbox, Send, File, Archive, Star, Clock, AlertCircle } from 'lucide-react';
import { clsx } from 'clsx';

interface SidebarProps {
  isOpen: boolean;
  activeFolder: string;
  onSelect: (folder: string) => void;
  onCompose: () => void;
}

export function Sidebar({ isOpen, activeFolder, onSelect, onCompose }: SidebarProps) {
  const navItems = [
    { id: 'inbox', label: 'Inbox', icon: <Inbox className="w-5 h-5" /> },
    { id: 'starred', label: 'Starred', icon: <Star className="w-5 h-5" /> },
    { id: 'snoozed', label: 'Snoozed', icon: <Clock className="w-5 h-5" /> },
    { id: 'sent', label: 'Sent', icon: <Send className="w-5 h-5" /> },
    { id: 'drafts', label: 'Drafts', icon: <File className="w-5 h-5" /> },
    { id: 'archived', label: 'All Mail', icon: <Archive className="w-5 h-5" /> },
    { id: 'spam', label: 'Spam', icon: <AlertCircle className="w-5 h-5" /> },
  ];

  return (
    <div className={clsx(
      "flex flex-col bg-surfaceVariant transition-all duration-300 overflow-hidden",
      isOpen ? "w-64 px-3" : "w-[72px] items-center px-1"
    )}>
      <div className="py-4 w-full">
        <button 
          onClick={onCompose}
          className={clsx(
            "bg-secondary text-onSecondary hover:shadow-md transition-shadow flex items-center justify-center rounded-2xl h-14",
            isOpen ? "w-[140px] px-4 space-x-3" : "w-14"
          )}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" className="fill-current"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34a.9959.9959 0 00-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"></path></svg>
          {isOpen && <span className="font-medium text-sm">Compose</span>}
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto w-full pr-1 space-y-1 mt-2 scrollbar-hide">
        {navItems.map(item => (
          <button
            key={item.id}
            onClick={() => onSelect(item.id)}
            className={clsx(
              "flex items-center rounded-r-3xl h-10 transition-colors w-full",
              isOpen ? "px-4 justify-start space-x-4" : "justify-center rounded-3xl w-12 mx-auto",
              activeFolder === item.id 
                ? "bg-secondary text-onSecondary shadow-sm font-semibold" 
                : "text-onSurfaceVariant hover:bg-black/5"
            )}
            title={!isOpen ? item.label : undefined}
          >
            {item.icon}
            {isOpen && <span className="text-sm truncate">{item.label}</span>}
            {isOpen && item.id === 'inbox' && (
              <span className="ml-auto text-xs font-medium">12</span>
            )}
          </button>
        ))}
      </nav>
    </div>
  );
}
