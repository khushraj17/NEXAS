
import {
  Plus,
  MessageSquare,
  Search,
  PanelLeftClose,
  Trash2,
} from "lucide-react";

function Sidebar({
  open,
  onClose,
  onNewChat,
  conversations,
  activeConversationId,
  onSelectConversation,
  onDeleteConversation,
}) {
  const handleDelete = (id, title) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${title}"?`
    );

    if (confirmed) {
      onDeleteConversation(id);
    }
  };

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
      >
        <Search size={17} />
        Search chats
      </button>

      <div className="mt-8">
        <p className="text-xs text-neutral-500 mb-4">
          RECENT CONVERSATIONS
        </p>

        <div className="flex flex-col gap-1 max-h-[60vh] overflow-y-auto chat-scrollbar">
          {conversations.length === 0 ? (
            <p className="text-sm text-neutral-500 p-2">
              No conversations yet
            </p>
          ) : (
            conversations.map((conversation) => (
              <div
                key={conversation.id}
                className={`
                  group flex items-center gap-1 rounded-lg
                  ${
                    activeConversationId === conversation.id
                      ? "bg-white/10"
                      : "hover:bg-white/5"
                  }
                `}
              >
                <button
                  onClick={() =>
                    onSelectConversation(conversation.id)
                  }
                  className={`
                    flex-1 min-w-0 flex items-center gap-3
                    text-left text-sm p-2
                    ${
                      activeConversationId === conversation.id
                        ? "text-[#D4FF24]"
                        : "text-neutral-300"
                    }
                  `}
                >
                  <MessageSquare size={16} className="shrink-0" />
                  <span className="truncate">
                    {conversation.title}
                  </span>
                </button>

                <button
                  onClick={() =>
                    handleDelete(conversation.id, conversation.title)
                  }
                  aria-label={`Delete ${conversation.title}`}
                  title="Delete conversation"
                  className="p-2 mr-1 text-neutral-500 hover:text-red-400 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
