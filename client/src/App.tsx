import { useState } from 'react';
import { useEmails, useEmailAction } from './hooks/useEmails';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import { Sidebar } from './components/Sidebar';
import { ThreadList } from './components/ThreadList';
import { ReadingPane } from './components/ReadingPane';
import { ComposeModal } from './components/ComposeModal';
import { Search, Menu, Settings, Grid, Mail } from 'lucide-react';

export default function App() {
  const [activeFolder, setActiveFolder] = useState('inbox');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [composeOpen, setComposeOpen] = useState(false);

  const { data: emails = [] } = useEmails(activeFolder);
  const { mutate: doAction } = useEmailAction();

  const handleArchive = () => {
    if (!selectedId) return;
    doAction({ id: selectedId, action: 'archive', folder: activeFolder });
    
    // Auto-select next email
    const currentIndex = emails.findIndex(e => e.id === selectedId);
    if (currentIndex < emails.length - 1) {
      setSelectedId(emails[currentIndex + 1].id);
    } else {
      setSelectedId(null);
    }
  };

  useKeyboardShortcuts({
    'j': () => {
      if (!emails.length) return;
      const index = emails.findIndex(e => e.id === selectedId);
      if (index < emails.length - 1) setSelectedId(emails[index + 1].id);
      else setSelectedId(emails[0].id);
    },
    'k': () => {
      if (!emails.length) return;
      const index = emails.findIndex(e => e.id === selectedId);
      if (index > 0) setSelectedId(emails[index - 1].id);
      else setSelectedId(emails[emails.length - 1].id);
    },
    'e': handleArchive,
    'c': () => setComposeOpen(true),
  });

  const selectedEmail = emails.find(e => e.id === selectedId);

  return (
    <div className="flex flex-col h-screen w-full bg-background md3-theme">
      {/* Top Header */}
      <header className="h-[64px] flex items-center justify-between px-4 bg-surfaceVariant text-onSurfaceVariant">
        <div className="flex items-center space-x-4">
          <button className="p-2 hover:bg-black/5 rounded-full transition-colors" onClick={() => setSidebarOpen(!sidebarOpen)}>
            <Menu className="w-6 h-6" />
          </button>
          <Mail className="w-8 h-8 text-primary" />
        </div>
        
        <div className="flex-1 max-w-2xl px-8 hidden md:block">
          <div className="relative flex items-center w-full h-12 rounded-full bg-surface text-onSurfaceVariant shadow-sm focus-within:shadow-md transition-shadow">
            <Search className="absolute left-4 w-5 h-5 text-gray-500" />
            <input 
              className="w-full bg-transparent pl-12 pr-4 outline-none placeholder-gray-500"
              placeholder="Search mail"
            />
          </div>
        </div>

        <div className="flex items-center space-x-2">
           <button className="p-2 hover:bg-black/5 rounded-full hidden sm:block"><Settings className="w-6 h-6"/></button>
           <button className="p-2 hover:bg-black/5 rounded-full hidden sm:block"><Grid className="w-6 h-6"/></button>
           <div className="w-8 h-8 rounded-full bg-primary text-onPrimary flex items-center justify-center font-bold ml-2">D</div>
        </div>
      </header>

      {/* Main Layout */}
      <div className="flex flex-1 overflow-hidden">
        <Sidebar 
          isOpen={sidebarOpen} 
          activeFolder={activeFolder} 
          onSelect={(f) => { setActiveFolder(f); setSelectedId(null); }}
          onCompose={() => setComposeOpen(true)}
        />
        
        <div className="flex flex-1 overflow-hidden rounded-tl-2xl bg-surface shadow-sm m-2 mt-0 ml-0 border border-gray-100">
           {/* Thread List Pane */}
           <div className={`w-full md:w-[350px] lg:w-[400px] flex-shrink-0 border-r border-gray-200 bg-surface flex flex-col ${selectedId && 'hidden md:flex'}`}>
              <ThreadList 
                emails={emails} 
                selectedId={selectedId} 
                onSelect={(id) => {
                    setSelectedId(id);
                    if (!emails.find(e => e.id === id)?.is_read) {
                        doAction({ id, action: 'mark_read', folder: activeFolder });
                    }
                }} 
              />
           </div>

           {/* Reading Pane */}
           <div className={`flex-1 overflow-hidden bg-surface ${!selectedId && 'hidden md:flex flex-col items-center justify-center text-gray-400'}`}>
              {selectedEmail ? (
                 <ReadingPane 
                   email={selectedEmail} 
                   onArchive={handleArchive}
                   onBack={() => setSelectedId(null)}
                 />
              ) : (
                <div className="text-center p-8">
                   <div className="w-48 h-48 mx-auto opacity-20 bg-[url('https://ssl.gstatic.com/ui/v1/icons/mail/rfr/empty_state_inbox_v2.svg')] bg-contain bg-no-repeat bg-center mb-4 text-center"></div>
                   <p className="text-lg text-gray-500">Nothing selected</p>
                   <p className="text-sm">Select an item to read</p>
                </div>
              )}
           </div>
        </div>
      </div>

      {composeOpen && <ComposeModal onClose={() => setComposeOpen(false)} />}
    </div>
  );
}
