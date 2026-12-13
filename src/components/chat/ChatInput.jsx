
import { useState } from "react";
import { Plus, Paperclip, ArrowUp } from "lucide-react";

function ChatInput({ onSend }) {
  const [input, setInput] = useState("");

  const handleSubmit = () => {
    const message = input.trim();

    if (!message) return;

    onSend(message);
    setInput("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="glass-panel rounded-2xl p-4">

      <textarea
        rows={2}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Message NEXAS..."
        className="w-full bg-transparent resize-none outline-none text-sm placeholder:text-neutral-600"
      />

      <div className="flex items-center justify-between mt-3">

        <div className="flex items-center gap-4 text-neutral-500">
          <button type="button">
            <Plus size={19} />
          </button>

          <button type="button">
            <Paperclip size={19} />
          </button>
        </div>

        <button
          onClick={handleSubmit}
          disabled={!input.trim()}
          className="bg-[#D4FF24] text-black p-2 rounded-xl hover:bg-[#C3EE18] disabled:opacity-40 transition"
        >
          <ArrowUp size={19} />
        </button>

      </div>

    </div>
  );
}

export default ChatInput;
