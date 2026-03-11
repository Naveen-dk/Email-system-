import { Email } from '../lib/types';
import { Archive, Trash2, MailOpen, MoreVertical, Reply, ArrowLeft } from 'lucide-react';

interface ReadingPaneProps {
  email: Email;
  onArchive: () => void;
  onBack: () => void;
}

export function ReadingPane({ email, onArchive, onBack }: ReadingPaneProps) {
  return (
    <div className="flex flex-col h-full bg-surface w-full">
      {/* Action Toolbar */}
      <div className="h-14 flex items-center px-4 border-b border-gray-200 justify-between bg-surfaceVariant text-onSurfaceVariant">
        <div className="flex space-x-4">
           {/* Mobile Back Button */}
           <button onClick={onBack} className="md:hidden p-2 hover:bg-black/5 rounded-full tooltip" title="Back"><ArrowLeft className="w-5 h-5"/></button>
           
           <button onClick={onArchive} className="p-2 hover:bg-black/5 rounded-full tooltip" title="Archive (e)"><Archive className="w-5 h-5"/></button>
           <button className="p-2 hover:bg-black/5 rounded-full tooltip" title="Delete (#)"><Trash2 className="w-5 h-5"/></button>
           <button className="p-2 hover:bg-black/5 rounded-full tooltip" title="Mark Unread (shift+u)"><MailOpen className="w-5 h-5"/></button>
           <div className="w-[1px] h-6 bg-gray-300 mx-2 self-center"></div>
           <button className="p-2 hover:bg-black/5 rounded-full"><MoreVertical className="w-5 h-5"/></button>
        </div>
        <div>
           <span className="text-sm text-gray-500">1 of 50</span>
        </div>
      </div>

      {/* Main Email Flow */}
      <div className="flex-1 overflow-y-auto w-full p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
            {/* Subject */}
            <h2 className="text-2xl font-normal text-onSurfaceVariant mb-8 truncate flex items-center justify-between">
                <span className="truncate pr-4">{email.subject}</span>
                <span className="px-2 py-0.5 text-xs bg-gray-100 text-gray-600 rounded-md font-medium shrink-0">Inbox</span>
            </h2>

            {/* Sender and Details */}
            <div className="flex items-start mb-6 justify-between group">
                <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-blue-500 to-primary flex items-center justify-center text-white text-xl font-medium shadow-sm">
                        {email.sender_name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                        <div className="flex items-center space-x-2">
                           <span className="font-semibold text-gray-900">{email.sender_name}</span>
                           <span className="text-sm text-gray-500">&lt;{email.sender_email}&gt;</span>
                        </div>
                        <div className="text-xs text-gray-500 mt-0.5">
                            to me <span className="text-[10px] ml-1">▼</span>
                        </div>
                    </div>
                </div>
                
                <div className="flex items-center space-x-4 text-gray-500">
                    <span className="text-xs">{new Date(email.received_at).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short'})}</span>
                    <div className="hidden group-hover:flex space-x-2">
                        <button className="p-1.5 hover:bg-gray-100 rounded-full" title="Reply"><Reply className="w-4 h-4" /></button>
                        <button className="p-1.5 hover:bg-gray-100 rounded-full" title="More"><MoreVertical className="w-4 h-4" /></button>
                    </div>
                </div>
            </div>

            {/* Body */}
            <div className="prose prose-blue max-w-none text-gray-800 text-[15px] leading-relaxed tracking-wide min-h-[300px]"
                 dangerouslySetInnerHTML={{ __html: email.body_html }} />

            {/* Reply Input Box */}
            <div className="mt-8 pt-4 pb-8 flex space-x-4 border-t border-gray-100 items-start">
               <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white text-sm font-medium shrink-0">D</div>
               <div className="flex-1 w-full bg-surface border border-gray-200 rounded-3xl shadow-sm cursor-text hover:shadow-md transition-shadow py-3 px-6 text-gray-500 items-center justify-between">
                   <span>Reply to {email.sender_name}...</span>
               </div>
            </div>
        </div>
      </div>
    </div>
  );
}
