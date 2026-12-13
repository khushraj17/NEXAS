
import { useState } from "react";
import Navbar from "./components/layout/Navbar";
import Sidebar from "./components/layout/Sidebar";
import Workspace from "./components/layout/Workspace";
import useConversations from "./hooks/useConversations";

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const {
    conversations,
    activeConversationId,
    activeConversation,
    handleNewChat,
    handleSelectConversation,
    handleSendMessage,
    handleDeleteConversation,
  } = useConversations();

  const handleStartNewChat = () => {
    handleNewChat();
    setSidebarOpen(false);
  };

  const handleSelectChat = (id) => {
    handleSelectConversation(id);
    setSidebarOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-[#F2F2F2]">
      <Navbar
        onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
      />

      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onNewChat={handleStartNewChat}
        conversations={conversations}
        activeConversationId={activeConversationId}
        onSelectConversation={handleSelectChat}
        onDeleteConversation={handleDeleteConversation}
      />

      <Workspace
        messages={activeConversation?.messages || []}
        onSendMessage={handleSendMessage}
      />
    </div>
  );
}

export default App;
