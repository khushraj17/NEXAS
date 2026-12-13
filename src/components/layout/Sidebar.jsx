
import {
  Plus,
  MessageSquare,
  Search,
  PanelLeftClose,
} from "lucide-react";

function Sidebar({ open, onClose, onNewChat }) {
  return (
    <aside
      className={`
        fixed left-5 top-24 bottom-5 z-40
        w-72 glass-panel p-4 rounded-2xl
        transition-all duration-300
        ${
          open
            ? "translate-x-0 opacity-100"
            : "-translate-x-full opacity-0 pointer-events-none"
        }
      `}
    >
      <div className="flex items-center justify-between mb-6">
        <span className="text-sm text-neutral-400">
          WORKSPACE
        </span>

        <button onClick={onClose} aria-label="Close sidebar">
          <PanelLeftClose size={18} />
        </button>
      </div>

      <button
        onClick={onNewChat}
        className="w-full flex items-center gap-3 bg-[#D4FF24] text-black rounded-xl p-3 font-semibold text-sm hover:bg-[#C3EE18] transition"
      >
        <Plus size={18} />
        New Chat
      </button>

      <button
        type="button"
        disabled
        className="w-full flex items-center gap-3 text-neutral-500 p-3 mt-3 cursor-not-allowed"
        title="Coming soon"
      >
        <Search size={17} />
        Search chats
      </button>

      <div className="mt-8">
        <p className="text-xs text-neutral-500 mb-4">
          RECENT CONVERSATIONS
        </p>

        <div className="flex items-center gap-3 text-sm text-neutral-500 p-2">
          <MessageSquare size={16} />
          <span>No saved conversations yet</span>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
