import React, { useEffect, useCallback, useState } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import Link from "@tiptap/extension-link";
import {
  Bold,
  Italic,
  Strikethrough,
  Code,
  Heading1,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Quote,
  Minus,
  Link as LinkIcon,
  Unlink,
  Undo,
  Redo,
  RemoveFormatting,
  SquareCode,
  CodeXml,
} from "lucide-react";

interface TiptapEditorProps {
  content: string;
  onChange: (html: string) => void;
  placeholder?: string;
  className?: string;
  minHeight?: string;
  variant?: "full" | "forum" | "minimal";
}

export default function TiptapEditor({
  content,
  onChange,
  placeholder = "Write your article content here...",
  className = "",
  minHeight = "min-h-[220px]",
  variant = "full",
}: TiptapEditorProps) {
  const [isHtmlMode, setIsHtmlMode] = useState(false);
  const [rawHtml, setRawHtml] = useState(content);

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3],
        },
      }),
      Placeholder.configure({
        placeholder,
        emptyEditorClass: "is-editor-empty",
      }),
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: "text-sky-500 underline underline-offset-2 hover:text-sky-600 cursor-pointer",
        },
      }),
    ],
    content,
    onUpdate: ({ editor }) => {
      const html = editor.getHTML();
      onChange(html);
      setRawHtml(html);
    },
    editorProps: {
      handlePaste: (_view, event) => {
        const text = event.clipboardData?.getData("text/plain");
        // If the pasted text contains HTML tags (e.g. copied from code snippets or markdown output)
        if (
          text &&
          /<\/?(h[1-6]|p|div|ul|ol|li|blockquote|pre|code|hr|strong|em|a|br)[^>]*>/i.test(text)
        ) {
          event.preventDefault();
          editor?.commands.insertContent(text);
          return true;
        }
        return false;
      },
      attributes: {
        class: `prose-editor focus:outline-none p-4 text-xs sm:text-sm text-slate-800 dark:text-slate-100 leading-relaxed ${minHeight}`,
      },
    },
  });

  // Sync external content changes (e.g. form reset or pre-population)
  useEffect(() => {
    if (!editor) return;
    if (content === "" && editor.getText() !== "") {
      editor.commands.setContent("");
      setRawHtml("");
    } else if (content && editor.getHTML() !== content && !editor.isFocused && !isHtmlMode) {
      editor.commands.setContent(content);
      setRawHtml(content);
    }
  }, [content, editor, isHtmlMode]);

  const toggleHtmlMode = () => {
    if (!editor) return;
    if (isHtmlMode) {
      // Switching back to visual mode from HTML
      editor.commands.setContent(rawHtml);
      onChange(rawHtml);
      setIsHtmlMode(false);
    } else {
      // Switching to HTML mode
      const currentHtml = editor.getHTML();
      setRawHtml(currentHtml);
      setIsHtmlMode(true);
    }
  };

  const handleRawHtmlChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setRawHtml(val);
    onChange(val);
  };

  const setLink = useCallback(() => {
    if (!editor) return;
    const previousUrl = editor.getAttributes("link").href;
    const url = window.prompt("Enter link URL (e.g. https://example.com):", previousUrl);

    if (url === null) return; // cancelled

    if (url.trim() === "") {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
      return;
    }

    // Ensure valid URL prefix
    const finalUrl = /^https?:\/\//i.test(url) ? url : `https://${url}`;
    editor.chain().focus().extendMarkRange("link").setLink({ href: finalUrl }).run();
  }, [editor]);

  if (!editor) {
    return (
      <div className="w-full border border-slate-200 dark:border-slate-700 rounded-xl p-6 bg-slate-50 dark:bg-slate-800 animate-pulse text-xs text-slate-400">
        Loading editor...
      </div>
    );
  }

  // Helper for button styling
  const btnClass = (isActive: boolean = false) =>
    `p-1.5 rounded-lg text-xs font-medium transition-all duration-150 cursor-pointer flex items-center justify-center ${
      isActive
        ? "bg-sky-100 dark:bg-sky-950/70 text-[#0ea5e9] shadow-xs"
        : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-slate-700/60"
    }`;

  // Word & character stats
  const textContent = editor.getText();
  const wordCount = textContent.trim() ? textContent.trim().split(/\s+/).length : 0;
  const charCount = textContent.length;

  return (
    <div
      className={`w-full border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50/60 dark:bg-slate-850 focus-within:border-sky-500 focus-within:ring-2 focus-within:ring-sky-500/20 transition-all overflow-hidden flex flex-col ${className}`}
    >
      {/* Rich Editor Toolbar */}
      <div className="flex flex-wrap items-center gap-1 p-2 bg-slate-100/80 dark:bg-slate-800/90 border-b border-slate-200 dark:border-slate-700 text-xs select-none">
        {/* Headings */}
        <button
          type="button"
          title="Heading 1"
          disabled={isHtmlMode}
          onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
          className={`${btnClass(editor.isActive("heading", { level: 1 }))} disabled:opacity-30`}
        >
          <Heading1 className="w-4 h-4" />
        </button>
        <button
          type="button"
          title="Heading 2"
          disabled={isHtmlMode}
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          className={`${btnClass(editor.isActive("heading", { level: 2 }))} disabled:opacity-30`}
        >
          <Heading2 className="w-4 h-4" />
        </button>
        <button
          type="button"
          title="Heading 3"
          disabled={isHtmlMode}
          onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
          className={`${btnClass(editor.isActive("heading", { level: 3 }))} disabled:opacity-30`}
        >
          <Heading3 className="w-4 h-4" />
        </button>

        <div className="w-[1px] h-4 bg-slate-200 dark:bg-slate-700 mx-1" />

        {/* Inline formatting */}
        <button
          type="button"
          title="Bold (Ctrl+B)"
          disabled={isHtmlMode}
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={`${btnClass(editor.isActive("bold"))} disabled:opacity-30`}
        >
          <Bold className="w-4 h-4" />
        </button>
        <button
          type="button"
          title="Italic (Ctrl+I)"
          disabled={isHtmlMode}
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={`${btnClass(editor.isActive("italic"))} disabled:opacity-30`}
        >
          <Italic className="w-4 h-4" />
        </button>
        <button
          type="button"
          title="Strikethrough"
          disabled={isHtmlMode}
          onClick={() => editor.chain().focus().toggleStrike().run()}
          className={`${btnClass(editor.isActive("strike"))} disabled:opacity-30`}
        >
          <Strikethrough className="w-4 h-4" />
        </button>
        <button
          type="button"
          title="Inline Code"
          disabled={isHtmlMode}
          onClick={() => editor.chain().focus().toggleCode().run()}
          className={`${btnClass(editor.isActive("code"))} disabled:opacity-30`}
        >
          <Code className="w-4 h-4" />
        </button>

        <div className="w-[1px] h-4 bg-slate-200 dark:bg-slate-700 mx-1" />

        {/* Lists & Blocks */}
        <button
          type="button"
          title="Bullet List"
          disabled={isHtmlMode}
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={`${btnClass(editor.isActive("bulletList"))} disabled:opacity-30`}
        >
          <List className="w-4 h-4" />
        </button>
        <button
          type="button"
          title="Numbered List"
          disabled={isHtmlMode}
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={`${btnClass(editor.isActive("orderedList"))} disabled:opacity-30`}
        >
          <ListOrdered className="w-4 h-4" />
        </button>
        <button
          type="button"
          title="Blockquote"
          disabled={isHtmlMode}
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          className={`${btnClass(editor.isActive("blockquote"))} disabled:opacity-30`}
        >
          <Quote className="w-4 h-4" />
        </button>
        <button
          type="button"
          title="Code Block"
          disabled={isHtmlMode}
          onClick={() => editor.chain().focus().toggleCodeBlock().run()}
          className={`${btnClass(editor.isActive("codeBlock"))} disabled:opacity-30`}
        >
          <SquareCode className="w-4 h-4" />
        </button>
        <button
          type="button"
          title="Divider"
          disabled={isHtmlMode}
          onClick={() => editor.chain().focus().setHorizontalRule().run()}
          className={`${btnClass(false)} disabled:opacity-30`}
        >
          <Minus className="w-4 h-4" />
        </button>

        <div className="w-[1px] h-4 bg-slate-200 dark:bg-slate-700 mx-1" />

        {/* Link / Unlink */}
        <button
          type="button"
          title={editor.isActive("link") ? "Edit Link" : "Insert Link"}
          disabled={isHtmlMode}
          onClick={setLink}
          className={`${btnClass(editor.isActive("link"))} disabled:opacity-30`}
        >
          <LinkIcon className="w-4 h-4" />
        </button>
        {editor.isActive("link") && !isHtmlMode && (
          <button
            type="button"
            title="Remove Link"
            onClick={() => editor.chain().focus().unsetLink().run()}
            className={btnClass(false)}
          >
            <Unlink className="w-4 h-4" />
          </button>
        )}

        {/* Clear formatting */}
        <button
          type="button"
          title="Clear Formatting"
          disabled={isHtmlMode}
          onClick={() => editor.chain().focus().clearNodes().unsetAllMarks().run()}
          className={`${btnClass(false)} disabled:opacity-30`}
        >
          <RemoveFormatting className="w-4 h-4" />
        </button>

        <div className="w-[1px] h-4 bg-slate-200 dark:bg-slate-700 mx-1" />

        {/* Undo / Redo */}
        <button
          type="button"
          title="Undo (Ctrl+Z)"
          disabled={isHtmlMode || !editor.can().undo()}
          onClick={() => editor.chain().focus().undo().run()}
          className={`${btnClass(false)} disabled:opacity-30 disabled:pointer-events-none`}
        >
          <Undo className="w-4 h-4" />
        </button>
        <button
          type="button"
          title="Redo (Ctrl+Y)"
          disabled={isHtmlMode || !editor.can().redo()}
          onClick={() => editor.chain().focus().redo().run()}
          className={`${btnClass(false)} disabled:opacity-30 disabled:pointer-events-none`}
        >
          <Redo className="w-4 h-4" />
        </button>

        {/* HTML Source Code Toggle (Shown in full variant) */}
        {variant === "full" && (
          <div className="ml-auto flex items-center">
            <button
              type="button"
              title={isHtmlMode ? "Switch to Visual Editor" : "View / Edit HTML Source"}
              onClick={toggleHtmlMode}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                isHtmlMode
                  ? "bg-amber-500 text-white shadow-xs"
                  : "bg-slate-200/80 dark:bg-slate-700/80 text-slate-700 dark:text-slate-200 hover:bg-sky-100 hover:text-sky-600 dark:hover:bg-slate-700"
              }`}
            >
              <CodeXml className="w-3.5 h-3.5" />
              <span>{isHtmlMode ? "Visual View" : "HTML Source"}</span>
            </button>
          </div>
        )}
      </div>

      {/* Editor Content Area */}
      <div className="bg-white dark:bg-slate-900 flex-1 max-h-[380px] overflow-y-auto cursor-text">
        {isHtmlMode ? (
          <textarea
            value={rawHtml}
            onChange={handleRawHtmlChange}
            placeholder="Paste or write raw HTML code here..."
            className={`w-full p-4 font-mono text-xs leading-relaxed bg-slate-950 text-emerald-400 outline-none resize-none ${minHeight}`}
          />
        ) : (
          <EditorContent editor={editor} />
        )}
      </div>

      {/* Editor Footer / Word Count (Shown in full variant) */}
      {variant === "full" && (
        <div className="flex items-center justify-between px-3 py-1.5 bg-slate-50 dark:bg-slate-800/80 border-t border-slate-100 dark:border-slate-800 text-[10px] text-slate-400">
          <span>
            {isHtmlMode ? "Editing Raw HTML Source Code" : "Rich Text Editor (Smart HTML Paste enabled)"}
          </span>
          <div className="flex items-center gap-3">
            <span>{wordCount} {wordCount === 1 ? "word" : "words"}</span>
            <span>•</span>
            <span>{charCount} {charCount === 1 ? "character" : "characters"}</span>
          </div>
        </div>
      )}
    </div>
  );
}
