import React, { useState } from "react";
import { Bold, Strikethrough, Link as LinkIcon, Code, Braces, List } from "lucide-react";
import { toast } from "sonner";

export const MarkdownNoteEditor: React.FC = React.memo(() => {
  const [mode, setMode] = useState<"write" | "preview">("write");
  const [content, setContent] = useState("");

  const handleSave = () => {
    if (!content.trim()) return;
    toast.success("Note saved successfully!");
  };

  const insertFormat = (before: string, after: string = "") => {
    setContent((prev) => `${prev}${before}text${after}`);
  };

  return (
    <div className="mt-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-xs">
      {/* Top Tab Mode Switch and Formatting Toolbar */}
      <div className="p-3 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 flex-wrap bg-slate-50/50 dark:bg-slate-900">
        <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
          <button
            type="button"
            onClick={() => setMode("write")}
            className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              mode === "write"
                ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs"
                : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            }`}
          >
            Write
          </button>
          <button
            type="button"
            onClick={() => setMode("preview")}
            className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              mode === "preview"
                ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs"
                : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            }`}
          >
            Preview
          </button>
        </div>

        {/* Markdown Action Tools */}
        {mode === "write" && (
          <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
            <button
              type="button"
              onClick={() => insertFormat("**", "**")}
              title="Bold"
              className="p-1 rounded hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer font-bold text-xs"
            >
              <Bold className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => insertFormat("~~", "~~")}
              title="Strikethrough"
              className="p-1 rounded hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer text-xs"
            >
              <Strikethrough className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => insertFormat("[title](", ")")}
              title="Link"
              className="p-1 rounded hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer text-xs"
            >
              <LinkIcon className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => insertFormat("`", "`")}
              title="Inline Code"
              className="p-1 rounded hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer text-xs"
            >
              <Code className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => insertFormat("\n```\n", "\n```\n")}
              title="Code Block"
              className="p-1 rounded hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer text-xs"
            >
              <Braces className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => insertFormat("\n- ")}
              title="Bullet List"
              className="p-1 rounded hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer text-xs"
            >
              <List className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Editor Content Area */}
      <div className="p-4 min-h-[140px] bg-white dark:bg-slate-900">
        {mode === "write" ? (
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write your note here with Markdown support..."
            className="w-full bg-transparent text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none resize-none h-32 leading-relaxed font-sans"
          />
        ) : (
          <div className="text-sm text-slate-800 dark:text-slate-200 min-h-[128px] whitespace-pre-wrap leading-relaxed">
            {content ? content : <span className="text-slate-400 italic">No notes written yet to preview.</span>}
          </div>
        )}
      </div>

      {/* Save Action Footer with EduTech Sky Button */}
      <div className="p-3 border-t border-slate-200 dark:border-slate-800 flex justify-end bg-slate-50/50 dark:bg-slate-900">
        <button
          type="button"
          onClick={handleSave}
          disabled={!content.trim()}
          className="px-6 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white disabled:opacity-40 disabled:cursor-not-allowed text-xs font-semibold transition-colors cursor-pointer shadow-xs"
        >
          Save Note
        </button>
      </div>
    </div>
  );
});

MarkdownNoteEditor.displayName = "MarkdownNoteEditor";
export default MarkdownNoteEditor;
