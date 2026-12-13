
import WelcomeScreen from "../chat/WelcomeScreen";
import ChatInput from "../chat/ChatInput";
import MessageList from "../chat/MessageList";

function Workspace({ messages, onSendMessage }) {
  return (
    <main className="h-screen flex flex-col items-center px-5 pt-24 pb-5">
      <div className="w-full max-w-3xl flex-1 min-h-0 overflow-y-auto chat-scrollbar">
        {messages.length === 0 ? (
          <div className="min-h-full flex items-center justify-center">
            <WelcomeScreen />
          </div>
        ) : (
          <MessageList messages={messages} />
        )}
      </div>

      <div className="w-full max-w-3xl shrink-0 pt-4">
        <ChatInput onSend={onSendMessage} />
      </div>
    </main>
  );
}

export default Workspace;
