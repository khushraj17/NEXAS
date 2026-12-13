
import {
  Plus,
  MessageSquare,
  Search,
  PanelLeftClose
} from "lucide-react";

function Sidebar({ open, onClose }) {
  return (
    <aside
        className={`
            fixed left-5 top-24 bottom-5 z-40
            w-72 glass-panel p-4 rounded-2xl
            transition-all duration-300
            ${open
            ? "translate-x-0 opacity-100"
            : "-translate-x-full opacity-0"}
        `}
        >

      <div className="flex items-center justify-between mb-6">

        <span className="text-sm text-neutral-400">
          WORKSPACE
        </span>

        <button onClick={onClose}>
          <PanelLeftClose size={18} />
        </button>

      </div>

      <button className="w-full flex items-center gap-3 bg-[#D4FF24] text-black rounded-xl p-3 font-semibold text-sm">
        <Plus size={18} />
        New Chat
      </button>

      <button className="w-full flex items-center gap-3 text-neutral-400 p-3 mt-3 hover:text-white">
        <Search size={17} />
        Search chats
      </button>

      <div className="mt-8">

        <p className="text-xs text-neutral-500 mb-4">
          RECENT CONVERSATIONS
        </p>

        <div className="flex items-center gap-3 text-sm text-neutral-300 p-2">
          <MessageSquare size={16} />
          <span>Getting started with AI</span>
        </div>

      </div>

    </aside>
  );
}

export default Sidebar;
