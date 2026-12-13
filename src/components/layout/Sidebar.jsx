
import { useState } from "react";
import {
  Plus,
  MessageSquare,
  Search,
  PanelLeftClose,
  MoreHorizontal,
  Pencil,
  Trash2,
  X,
} from "lucide-react";

function Sidebar({
  open,
  onClose,
  onNewChat,
  conversations,
  activeConversationId,
  onSelectConversation,
  onDeleteConversation,
  onRenameConversation,
}) {
  const [menuOpenId, setMenuOpenId] = useState(null);
  const [editingConversation, setEditingConversation] = useState(null);
  const [newTitle, setNewTitle] = useState("");

  const startRename = (conversation) => {
    setEditingConversation(conversation);
    setNewTitle(conversation.title);
    setMenuOpenId(null);
  };

  const cancelRename = () => {
    setEditingConversation(null);
    setNewTitle("");
  };

  const saveRename = () => {
    const title = newTitle.trim();

    if (!title) return;

    onRenameConversation(editingConversation.id, title);
    cancelRename();
  };

  const handleDelete = (id, title) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${title}"?`
    );

    if (confirmed) {
      onDeleteConversation(id);
      setMenuOpenId(null);
    }
  };

  return (
    <>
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
                    group relative flex items-center gap-1 rounded-lg
                    ${
                      activeConversationId === conversation.id
                        ? "bg-white/10"
                        : "hover:bg-white/5"
                    }
                  `}
                >
                  <button
                    onClick={() => {
                      onSelectConversation(conversation.id);
                      setMenuOpenId(null);
                    }}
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
                      setMenuOpenId(
                        menuOpenId === conversation.id
                          ? null
                          : conversation.id
                      )
                    }
                    aria-label="Conversation options"
                    className="p-2 mr-1 text-neutral-500 hover:text-white opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition"
                  >
                    <MoreHorizontal size={17} />
                  </button>

                  {menuOpenId === conversation.id && (
                    <div className="absolute right-2 top-10 z-50 w-36 glass-panel rounded-xl p-1 shadow-xl">
                      <button
                        onClick={() => startRename(conversation)}
                        className="w-full flex items-center gap-2 p-2 text-sm text-neutral-300 hover:bg-white/10 rounded-lg"
                      >
                        <Pencil size={14} />
                        Rename
                      </button>

                      <button
                        onClick={() =>
                          handleDelete(
                            conversation.id,
                            conversation.title
                          )
                        }
                        className="w-full flex items-center gap-2 p-2 text-sm text-red-400 hover:bg-white/10 rounded-lg"
                      >
                        <Trash2 size={14} />
                        Delete
                      </button>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </aside>

      {editingConversation && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 backdrop-blur-sm px-4">
          <div className="w-full max-w-md glass-panel rounded-2xl p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold">
                Rename conversation
              </h2>

              <button
                onClick={cancelRename}
                aria-label="Close dialog"
                className="text-neutral-500 hover:text-white"
              >
                <X size={19} />
              </button>
            </div>

            <label className="block text-xs text-neutral-400 mb-2">
              CONVERSATION TITLE
            </label>

            <input
              autoFocus
              value={newTitle}
              maxLength={80}
              onChange={(e) => setNewTitle(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") saveRename();
                if (e.key === "Escape") cancelRename();
              }}
              className="w-full bg-[#0B0B0B] border border-white/10 focus:border-[#D4FF24]/50 rounded-xl px-4 py-3 text-sm outline-none"
              placeholder="Enter conversation title..."
            />

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={cancelRename}
                className="px-4 py-2 text-sm text-neutral-400 hover:text-white"
              >
                Cancel
              </button>

              <button
                onClick={saveRename}
                disabled={!newTitle.trim()}
                className="px-5 py-2 text-sm font-semibold bg-[#D4FF24] text-black rounded-lg hover:bg-[#C3EE18] disabled:opacity-40"
              >
                Save changes
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Sidebar;
