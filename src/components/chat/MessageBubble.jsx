
import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import { Copy, Check } from "lucide-react";
import { useState } from "react";

function CodeBlock({ children }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const code = String(children.props.children).replace(/\n$/, "");

    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (error) {
      console.error("Copy failed:", error);
    }
  };

  return (
    <div className="my-4 overflow-hidden rounded-xl border border-white/10 bg-[#0B0B0B]">
      <div className="flex items-center justify-between px-4 py-2 border-b border-white/10">
        <span className="text-xs text-neutral-500">
          {children.props.className?.replace("language-", "") || "Code"}
        </span>

        <button
          onClick={handleCopy}
          className="flex items-center gap-2 text-xs text-neutral-400 hover:text-[#D4FF24]"
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>

      <pre className="overflow-x-auto p-4 text-sm">
        {children}
      </pre>
    </div>
  );
}

function MessageBubble({ message }) {
  const isUser = message.role === "user";

  return (
    <div className={`flex w-full ${isUser ? "justify-end" : "justify-start"}`}>

      <div
        className={`
          max-w-[85%] min-w-0 rounded-2xl px-5 py-4
          ${isUser
            ? "bg-[#171717] border border-white/10 text-white"
            : "text-neutral-200"}
        `}
      >
        {!isUser && (
          <div className="text-xs text-[#D4FF24] font-semibold mb-3 tracking-wider">
            NEXAS
          </div>
        )}

        <div className="text-sm leading-7 wrap-break-word">
          <ReactMarkdown
            rehypePlugins={[rehypeHighlight]}
            components={{
              pre: CodeBlock,
              a: ({ ...props }) => (
                <a
                  {...props}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#D4FF24] underline"
                />
              ),
            }}
          >
            {message.content}
          </ReactMarkdown>
        </div>

      </div>
    </div>
  );
}

export default MessageBubble;
