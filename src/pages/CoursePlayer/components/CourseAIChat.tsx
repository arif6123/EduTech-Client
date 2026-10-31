import React, { useState } from "react";
import { Send, Bot, User, Sparkles } from "lucide-react";

interface CourseAIChatProps {
  lessonTitle: string;
}

export const CourseAIChat: React.FC<CourseAIChatProps> = React.memo(({ lessonTitle }) => {
  const [messages, setMessages] = useState<Array<{ id: string; sender: "user" | "ai"; text: string }>>([
    {
      id: "ai-1",
      sender: "ai",
      text: `Hello! I am your EduTech AI Assistant for "${lessonTitle}". Ask me any question, doubt, or request a summary of this lesson!`,
    },
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = { id: `u-${Date.now()}`, sender: "user" as const, text: input };
    setMessages((prev) => [
      ...prev,
      userMsg,
      {
        id: `ai-${Date.now() + 1}`,
        sender: "ai" as const,
        text: `Here is a breakdown for "${input}": This topic connects directly with what is taught in ${lessonTitle}. Let me know if you need code examples or a step-by-step explanation!`,
      },
    ]);
    setInput("");
  };

  return (
    <div className="flex flex-col h-full select-none">
      {/* Quick Prompts */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-2 custom-player-scrollbar">
        {["Explain this lesson", "Key takeaways", "Quick Quiz"].map((prompt) => (
          <button
            key={prompt}
            type="button"
            onClick={() => setInput(prompt)}
            className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-sky-50 dark:bg-sky-950/40 text-sky-600 dark:text-sky-400 border border-sky-100 dark:border-sky-900/40 whitespace-nowrap hover:bg-sky-100 transition-colors cursor-pointer"
          >
            <Sparkles className="w-3 h-3 inline mr-1" />
            {prompt}
          </button>
        ))}
      </div>

      {/* Messages List */}
      <div className="flex-1 overflow-y-auto space-y-3 pr-1 custom-player-scrollbar">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-2.5 ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
          >
            {msg.sender === "ai" && (
              <div className="w-6 h-6 rounded-full bg-sky-500 text-white flex items-center justify-center shrink-0 mt-0.5">
                <Bot className="w-3.5 h-3.5" />
              </div>
            )}
            <div
              className={`max-w-[85%] p-3 rounded-2xl text-xs leading-relaxed ${
                msg.sender === "user"
                  ? "bg-sky-600 text-white rounded-br-xs"
                  : "bg-slate-50 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-slate-800 dark:text-slate-100 rounded-bl-xs"
              }`}
            >
              {msg.text}
            </div>
            {msg.sender === "user" && (
              <div className="w-6 h-6 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 flex items-center justify-center shrink-0 mt-0.5">
                <User className="w-3.5 h-3.5" />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Bottom Chat Input Bar */}
      <div className="pt-3 mt-2 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder="Ask AI about this lesson..."
          className="flex-1 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:border-sky-500 transition-colors"
        />
        <button
          type="button"
          onClick={handleSend}
          disabled={!input.trim()}
          className="p-2 rounded-xl bg-sky-600 hover:bg-sky-700 disabled:opacity-40 text-white transition-colors cursor-pointer shrink-0"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
});

CourseAIChat.displayName = "CourseAIChat";
export default CourseAIChat;

