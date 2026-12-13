
import { useState } from "react";
import Navbar from "./components/layout/Navbar";
import Sidebar from "./components/layout/Sidebar";
import Workspace from "./components/layout/Workspace";

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [messages, setMessages] = useState([]);

  const handleNewChat = () => {
    setMessages([]);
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
        onNewChat={handleNewChat}
      />

      <Workspace
        messages={messages}
        setMessages={setMessages}
      />
    </div>
  );
}

export default App;
