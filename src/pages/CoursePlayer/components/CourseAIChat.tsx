import React, { useState, useRef, useEffect, useCallback, useMemo } from "react";
import {
  Send,
  Bot,
  User,
  Sparkles,
  Copy,
  Check,
  SquareCode,
  Loader2,
  Share2,
} from "lucide-react";
import { toast } from "sonner";
import { useAskLessonAIMutation } from "@/redux/features/course/course.api";

interface CourseAIChatProps {
  lessonId?: string;
  lessonTitle: string;
}

interface IChatMsg {
  id: string;
  sender: "user" | "ai";
  text: string;
  timestamp: string;
}

// Sub-component: Individual Code / Formula Editor Box with 1-Click Copy
const CodeFormulaBlock: React.FC<{ code: string; language: string }> = ({ code, language }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      toast.success("Formula copied to clipboard!");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Failed to copy formula");
    }
  }, [code]);

  const displayTag = useMemo(() => {
    const raw = (language || "FORMULA").toUpperCase();
    if (raw === "MATH" || raw === "LATEX") return "FORMULA / MATH";
    return raw;
  }, [language]);

  return (
    <div className="my-2.5 rounded-xl border border-slate-700/80 bg-slate-900 dark:bg-slate-950 overflow-hidden shadow-xs text-left max-w-full">
      {/* Editor Header Bar */}
      <div className="flex items-center justify-between px-3 py-1.5 bg-slate-800/90 border-b border-slate-700/60 select-none">
        <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold tracking-wider text-sky-400">
          <SquareCode className="w-3.5 h-3.5 text-sky-400 shrink-0" />
          <span className="truncate">{displayTag}</span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="flex items-center gap-1 text-[11px] font-medium text-slate-300 hover:text-white px-2 py-0.5 rounded-md hover:bg-slate-700/60 transition-colors cursor-pointer shrink-0"
          title="Copy formula"
        >
          {copied ? (
            <>
              <Check className="w-3 h-3 text-emerald-400" />
              <span className="text-emerald-400 font-semibold text-[10px]">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-3 h-3" />
              <span className="text-[10px]">Copy</span>
            </>
          )}
        </button>
      </div>

      {/* Editor Content Area */}
      <pre className="p-3 font-mono text-[11px] leading-relaxed text-emerald-300 overflow-x-auto whitespace-pre-wrap break-words [overflow-wrap:anywhere] selection:bg-sky-500/30 custom-player-scrollbar">
        {code}
      </pre>
    </div>
  );
};

// Helper: Clean up LaTeX expressions into readable Unicode mathematical notation
const cleanLaTeX = (mathStr: string): string => {
  return mathStr
    .replace(/\\theta/g, "θ")
    .replace(/\\alpha/g, "α")
    .replace(/\\beta/g, "β")
    .replace(/\\gamma/g, "γ")
    .replace(/\\lambda/g, "λ")
    .replace(/\\omega/g, "ω")
    .replace(/\\pi/g, "π")
    .replace(/\^\{\\circ\}/g, "°")
    .replace(/\^\\circ/g, "°")
    .replace(/\\circ/g, "°")
    .replace(/\\_\{([^}]+)\}/g, "_$1")
    .replace(/_\{([^}]+)\}/g, "_$1")
    .replace(/\\times/g, "×")
    .replace(/\\cdot/g, "·")
    .replace(/\\le/g, "≤")
    .replace(/\\ge/g, "≥")
    .replace(/\\neq/g, "≠")
    .replace(/\\pm/g, "±")
    .replace(/\\approx/g, "≈")
    .replace(/\\sqrt\{([^}]+)\}/g, "√($1)")
    .replace(/\\vec\{([^}]+)\}/g, "$1⃗")
    .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, "($1 / $2)")
    .replace(/\\left|\\right/g, "")
    .replace(/[{}]/g, "")
    .trim();
};

// Helper: Strip stray emojis from headings to comply with clean UI rules
const stripEmojis = (str: string): string => {
  return str.replace(/[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu, "").trim();
};

// Tokenizer for inline formatting: $math$, **bold**, and `code`
const formatInlineText = (text: string): React.ReactNode => {
  const regex = /(\$[^$]+\$|\*\*[^*]+\*\*|`[^`]+`)/g;
  const parts = text.split(regex);

  return parts.map((part, index) => {
    // 1. Inline Math: $...$
    if (part.startsWith("$") && part.endsWith("$") && part.length > 2) {
      const mathContent = cleanLaTeX(part.slice(1, -1));
      return (
        <code
          key={index}
          className="font-mono text-[11px] font-semibold text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/60 px-1.5 py-0.5 rounded-md border border-sky-200/50 dark:border-sky-800/50 inline-block my-0.5 mx-0.5"
        >
          {mathContent}
        </code>
      );
    }
    // 2. Bold text: **...**
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={index} className="font-semibold text-slate-900 dark:text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    // 3. Inline code: `...`
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return (
        <code
          key={index}
          className="font-mono text-[11px] bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 px-1 py-0.5 rounded border border-slate-200/60 dark:border-slate-700/60"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
};

// Sub-component: Formatted Message Content (text + code/formula blocks)
const FormattedMessageContent: React.FC<{ text: string }> = ({ text }) => {
  const parts = useMemo(() => {
    const regex = /```([a-zA-Z0-9_-]*)\n([\s\S]*?)```/g;
    const blocks: Array<{ type: "text" | "code"; content: string; language?: string }> = [];
    let lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        blocks.push({
          type: "text",
          content: text.slice(lastIndex, match.index),
        });
      }
      blocks.push({
        type: "code",
        language: match[1] || "formula",
        content: match[2].trim(),
      });
      lastIndex = regex.lastIndex;
    }

    if (lastIndex < text.length) {
      blocks.push({
        type: "text",
        content: text.slice(lastIndex),
      });
    }

    return blocks;
  }, [text]);

  // Line-by-line block parser: headings, dividers, bullets, numbered lists, math
  const renderTextSegment = (txt: string) => {
    const lines = txt.split("\n");

    return lines.map((line, idx) => {
      const trimmed = line.trim();

      // 1. Horizontal Rule: --- or ***
      if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
        return <hr key={idx} className="my-2.5 border-slate-200 dark:border-slate-800" />;
      }

      // 2. Headings: #, ##, ###, ####
      const headingMatch = trimmed.match(/^(#{1,6})\s+(.*)$/);
      if (headingMatch) {
        const level = headingMatch[1].length;
        const cleanTitle = stripEmojis(headingMatch[2]);
        if (level <= 2) {
          return (
            <h3 key={idx} className="text-sm font-bold text-slate-900 dark:text-white mt-3 mb-1.5 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-sky-500 shrink-0" />
              <span>{formatInlineText(cleanTitle)}</span>
            </h3>
          );
        }
        return (
          <h4 key={idx} className="text-xs font-bold text-slate-800 dark:text-slate-100 mt-2.5 mb-1">
            {formatInlineText(cleanTitle)}
          </h4>
        );
      }

      // 3. Bullet List: * item or - item or • item
      const bulletMatch = trimmed.match(/^([*•-])\s+(.*)$/);
      if (bulletMatch) {
        return (
          <div key={idx} className="flex items-start gap-2 my-1 pl-0.5">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-500 mt-1.5 shrink-0" />
            <div className="flex-1 leading-relaxed">{formatInlineText(bulletMatch[2])}</div>
          </div>
        );
      }

      // 4. Numbered List: 1. item, 2. item
      const numberMatch = trimmed.match(/^(\d+)\.\s+(.*)$/);
      if (numberMatch) {
        return (
          <div key={idx} className="flex items-start gap-2 my-1 pl-0.5">
            <span className="text-[10px] font-mono font-bold text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/70 border border-sky-200/50 dark:border-sky-800/50 px-1.5 py-0.2 rounded-md shrink-0 mt-0.5">
              {numberMatch[1]}
            </span>
            <div className="flex-1 leading-relaxed">{formatInlineText(numberMatch[2])}</div>
          </div>
        );
      }

      // 5. Empty line spacing
      if (!trimmed) {
        return <div key={idx} className="h-1.5" />;
      }

      // 6. Regular prose line
      return (
        <div key={idx} className="leading-relaxed">
          {formatInlineText(line)}
        </div>
      );
    });
  };

  return (
    <div className="space-y-1 leading-relaxed text-xs break-words [overflow-wrap:anywhere] max-w-full">
      {parts.map((part, index) => {
        if (part.type === "code") {
          return (
            <CodeFormulaBlock
              key={index}
              code={part.content}
              language={part.language || "formula"}
            />
          );
        }
        return (
          <div key={index} className="space-y-0.5">
            {renderTextSegment(part.content)}
          </div>
        );
      })}
    </div>
  );
};

export const CourseAIChat: React.FC<CourseAIChatProps> = React.memo(({ lessonId, lessonTitle }) => {
  const [messages, setMessages] = useState<IChatMsg[]>([
    {
      id: "ai-initial",
      sender: "ai",
      text: `Hello! I am your EduTech AI Assistant for "${lessonTitle}". Ask me any questions, theory explanations, formulas, or request a quick quiz!`,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);
  const [input, setInput] = useState("");
  const [copiedMessageId, setCopiedMessageId] = useState<string | null>(null);

  // Dedicated scroll container ref: strictly scrolls only this container, NEVER outer window!
  const chatScrollContainerRef = useRef<HTMLDivElement | null>(null);

  const [askAI, { isLoading }] = useAskLessonAIMutation();

  // Reset or adjust initial greeting when lesson changes
  useEffect(() => {
    setMessages([
      {
        id: `ai-welcome-${lessonId || "default"}`,
        sender: "ai",
        text: `Hello! I am your EduTech AI Assistant for "${lessonTitle}". Ask me any question, theory breakdown, or formula derivation from this lesson!`,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      },
    ]);
  }, [lessonId, lessonTitle]);

  // Safe container-scoped auto-scroll: strictly prevents page jumping down
  useEffect(() => {
    if (chatScrollContainerRef.current) {
      chatScrollContainerRef.current.scrollTo({
        top: chatScrollContainerRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages, isLoading]);

  // Send message to Gemini via server API
  const handleSendMessage = useCallback(
    async (textToSend?: string) => {
      const query = (textToSend || input).trim();
      if (!query || isLoading) return;

      const userMsg: IChatMsg = {
        id: `u-${Date.now()}`,
        sender: "user",
        text: query,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      setMessages((prev) => [...prev, userMsg]);
      if (!textToSend) setInput("");

      // Prepare conversation history for context
      const history = messages
        .filter((m) => m.id !== "ai-initial" && !m.id.startsWith("ai-welcome-"))
        .slice(-6)
        .map((m) => ({
          role: m.sender === "user" ? "user" : "model",
          content: m.text,
        }));

      try {
        const response = await askAI({
          lessonId: lessonId || "",
          message: query,
          conversationHistory: history,
        }).unwrap();

        if (response?.data?.reply) {
          const aiMsg: IChatMsg = {
            id: `ai-${Date.now()}`,
            sender: "ai",
            text: response.data.reply,
            timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          };
          setMessages((prev) => [...prev, aiMsg]);
        }
      } catch (err: any) {
        const errorReply: IChatMsg = {
          id: `ai-err-${Date.now()}`,
          sender: "ai",
          text: err?.data?.message || "Sorry, I could not generate a response. Please verify your connection or try again.",
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        };
        setMessages((prev) => [...prev, errorReply]);
        toast.error("AI service error. Please try again.");
      }
    },
    [input, isLoading, messages, askAI, lessonId]
  );

  // Copy individual message
  const handleCopyMessage = useCallback(async (msg: IChatMsg) => {
    try {
      await navigator.clipboard.writeText(msg.text);
      setCopiedMessageId(msg.id);
      toast.success("Message copied to clipboard!");
      setTimeout(() => setCopiedMessageId(null), 2000);
    } catch {
      toast.error("Failed to copy message");
    }
  }, []);

  // Copy full chat history
  const handleCopyFullChat = useCallback(async () => {
    if (messages.length === 0) return;

    const fullTranscriptText = messages
      .map((m) => `[${m.timestamp}] ${m.sender === "user" ? "Student" : "AI Tutor"}:\n${m.text}\n`)
      .join("\n------------------------------------\n\n");

    const header = `# EduTech AI Tutoring Session\nLesson: ${lessonTitle}\nExported: ${new Date().toLocaleString()}\n\n====================================\n\n`;

    try {
      await navigator.clipboard.writeText(header + fullTranscriptText);
      toast.success("Full chat session copied to clipboard!");
    } catch {
      toast.error("Failed to copy full chat");
    }
  }, [messages, lessonTitle]);

  return (
    <div className="flex flex-col h-full min-h-0 overflow-x-hidden select-none">
      {/* Top Action Bar: Lesson & Copy Full Chat */}
      <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-200 dark:border-slate-800 shrink-0">
        <div className="flex items-center gap-1.5 min-w-0">
          <div className="w-5 h-5 rounded-md bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
            <Bot className="w-3.5 h-3.5" />
          </div>
          <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate">
            AI Assistant
          </span>
        </div>
        <button
          type="button"
          onClick={handleCopyFullChat}
          className="flex items-center gap-1 text-[11px] font-medium text-slate-500 hover:text-sky-600 dark:text-slate-400 dark:hover:text-sky-400 px-2 py-0.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
          title="Copy entire chat session"
        >
          <Share2 className="w-3 h-3" />
          <span>Copy Chat</span>
        </button>
      </div>

      {/* Quick Prompts Bar */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1.5 mb-2 shrink-0 custom-player-scrollbar">
        {[
          { label: "Explain this lesson", prompt: "Please explain this lesson thoroughly with core concepts and theory." },
          { label: "Key takeaways", prompt: "Give me the key takeaways, core principles, and all relevant formulas for this lesson." },
          { label: "Quick Quiz", prompt: "Give me a quick 2-question quiz based on this lesson with answers and formulas." },
        ].map((item) => (
          <button
            key={item.label}
            type="button"
            disabled={isLoading}
            onClick={() => handleSendMessage(item.prompt)}
            className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-sky-50 dark:bg-sky-950/40 text-sky-600 dark:text-sky-400 border border-sky-200/60 dark:border-sky-800/60 whitespace-nowrap hover:bg-sky-100 dark:hover:bg-sky-900/50 disabled:opacity-50 transition-colors cursor-pointer flex items-center gap-1 shrink-0"
          >
            <Sparkles className="w-3 h-3" />
            <span>{item.label}</span>
          </button>
        ))}
      </div>

      {/* Messages Stream: min-h-0 and overflow-x-hidden guarantee strict vertical scrolling without x-scroll */}
      <div
        ref={chatScrollContainerRef}
        className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden space-y-3 pr-1 custom-player-scrollbar"
      >
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
          >
            <div className={`flex gap-2 max-w-[95%] ${msg.sender === "user" ? "flex-row-reverse" : "flex-row"}`}>
              {/* Avatar */}
              {msg.sender === "ai" ? (
                <div className="w-6 h-6 rounded-full bg-sky-500 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                  <Bot className="w-3.5 h-3.5" />
                </div>
              ) : (
                <div className="w-6 h-6 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 flex items-center justify-center shrink-0 mt-0.5">
                  <User className="w-3.5 h-3.5" />
                </div>
              )}

              {/* Message Bubble: max-w-full and break-words eliminate horizontal overflow */}
              <div
                className={`p-3 rounded-2xl max-w-full overflow-hidden break-words [overflow-wrap:anywhere] ${
                  msg.sender === "user"
                    ? "bg-sky-600 text-white rounded-tr-xs shadow-xs"
                    : "bg-white dark:bg-slate-850 border border-slate-200/80 dark:border-slate-800 text-slate-800 dark:text-slate-100 rounded-tl-xs shadow-xs"
                }`}
              >
                <FormattedMessageContent text={msg.text} />

                {/* Footer Bar: Time + Copy Message Action */}
                <div
                  className={`mt-2 pt-1.5 flex items-center justify-between border-t text-[10px] ${
                    msg.sender === "user"
                      ? "border-sky-500/40 text-sky-100"
                      : "border-slate-100 dark:border-slate-800 text-slate-400"
                  }`}
                >
                  <span>{msg.timestamp}</span>
                  <button
                    type="button"
                    onClick={() => handleCopyMessage(msg)}
                    className="flex items-center gap-1 hover:opacity-100 opacity-70 transition-opacity cursor-pointer ml-3"
                    title="Copy message"
                  >
                    {copiedMessageId === msg.id ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-400" />
                        <span className="text-emerald-400 font-semibold">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Live Typing Indicator */}
        {isLoading && (
          <div className="flex items-start gap-2 max-w-[85%]">
            <div className="w-6 h-6 rounded-full bg-sky-500 text-white flex items-center justify-center shrink-0 mt-0.5 animate-pulse">
              <Bot className="w-3.5 h-3.5" />
            </div>
            <div className="p-2.5 rounded-2xl rounded-tl-xs bg-white dark:bg-slate-850 border border-slate-200/80 dark:border-slate-800 text-slate-500 dark:text-slate-400 text-xs flex items-center gap-2 shadow-xs">
              <Loader2 className="w-3.5 h-3.5 animate-spin text-sky-500 shrink-0" />
              <span className="truncate">EduTech AI is thinking & deriving formulas...</span>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Chat Input Bar: permanently pinned and visible with shrink-0 */}
      <div className="pt-2.5 mt-auto border-t border-slate-200 dark:border-slate-800 flex items-center gap-2 shrink-0 bg-white dark:bg-slate-900">
        <input
          type="text"
          value={input}
          disabled={isLoading}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSendMessage();
            }
          }}
          placeholder="Ask AI about this lesson, theory, or formulas..."
          className="flex-1 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:border-sky-500 disabled:opacity-50 transition-colors"
        />
        <button
          type="button"
          onClick={() => handleSendMessage()}
          disabled={!input.trim() || isLoading}
          className="p-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 disabled:opacity-40 text-white transition-colors cursor-pointer shrink-0 shadow-xs flex items-center justify-center"
          title="Send message"
        >
          {isLoading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Send className="w-4 h-4" />
          )}
        </button>
      </div>
    </div>
  );
});

CourseAIChat.displayName = "CourseAIChat";
export default CourseAIChat;
