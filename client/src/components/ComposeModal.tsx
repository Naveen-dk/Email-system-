import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { X, Minus, Maximize2, Paperclip, Image as ImageIcon, Send } from 'lucide-react';

export function ComposeModal({ onClose }: { onClose: () => void }) {
  const editor = useEditor({
    extensions: [StarterKit],
    content: '<br/><p></p>',
  });

  return (
    <div className="absolute bottom-0 right-[4%] xl:right-24 w-full md:w-[500px] h-[550px] max-h-[80vh] bg-white rounded-t-xl shadow-[0_0_15px_rgba(0,0,0,0.2)] flex flex-col z-50 overflow-hidden border border-gray-200">
      {/* Header */}
      <div className="bg-[#f0f4f9] h-10 px-4 flex justify-between items-center cursor-pointer rounded-t-xl">
        <span className="text-sm font-medium text-gray-700">New Message</span>
        <div className="flex space-x-1.5 opacity-70">
          <button className="hover:bg-gray-200 p-1 rounded-sm"><Minus className="w-4 h-4" /></button>
          <button className="hover:bg-gray-200 p-1 rounded-sm"><Maximize2 className="w-4 h-4" /></button>
          <button className="hover:bg-gray-200 p-1 rounded-sm" onClick={onClose}><X className="w-4 h-4" /></button>
        </div>
      </div>

      {/* Inputs */}
      <div className="flex flex-col flex-1">
        <div className="border-b border-gray-200 px-4 py-2 flex items-center">
            <span className="text-gray-500 text-sm w-12 cursor-text">To</span>
            <input type="text" className="flex-1 outline-none text-sm text-gray-800" autoFocus/>
        </div>
        <div className="border-b border-gray-200 px-4 py-2 flex items-center">
            <input type="text" placeholder="Subject" className="w-full outline-none text-sm font-medium text-gray-800 placeholder-gray-400" />
        </div>

        {/* Editor */}
        <div className="flex-1 overflow-y-auto px-4 py-3 cursor-text tiptap-container group">
          <EditorContent editor={editor} className="outline-none h-full prose prose-sm max-w-none text-gray-800 focus:outline-none focus-within:outline-none" />
        </div>
      </div>

      {/* Footer Toolbar */}
      <div className="p-3 border-t border-gray-100 flex items-center justify-between bg-white relative bottom-0">
          <div className="flex items-center space-x-3">
              <button 
                onClick={onClose}
                className="bg-primary hover:bg-blue-700 text-white px-6 py-2 rounded-full font-medium text-sm flex items-center space-x-2 shadow-sm transition-colors"
              >
                  <span>Send</span>
                  <div className="border-l border-blue-400 pl-2 ml-2 -mr-3 h-4 flex items-center"><Send className="w-3.5 h-3.5"/></div>
              </button>
              
              <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-md ml-4"><Paperclip className="w-5 h-5"/></button>
              <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-md"><ImageIcon className="w-5 h-5"/></button>
          </div>
          <div>
            <button className="p-2 text-gray-400 hover:bg-gray-100 rounded-md" onClick={onClose}><X className="w-5 h-5"/></button>
          </div>
      </div>
    </div>
  );
}
