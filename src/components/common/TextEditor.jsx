"use client";

import { useEffect } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import Link from "@tiptap/extension-link";
import Placeholder from "@tiptap/extension-placeholder";
import {
  Bold,
  Italic,
  Underline as UnderlineIcon,
  Strikethrough,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Quote,
  Link2,
  Unlink,
  Undo2,
  Redo2,
} from "lucide-react";

function ToolbarButton({ active = false, disabled = false, onClick, title, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      title={title}
      aria-label={title}
      aria-pressed={active}
      className={`inline-flex h-8 w-8 items-center justify-center rounded-lg transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
        active
          ? "bg-[#F28C28] text-white"
          : "text-gray-600 hover:bg-gray-200/80 hover:text-[#15181D]"
      }`}
    >
      {children}
    </button>
  );
}

export default function TextEditor({
  value = "",
  onChange,
  label,
  placeholder = "Start typing...",
  minHeight = "180px",
  disabled = false,
  className = "",
}) {
  const editor = useEditor({
    immediatelyRender: false,
    editable: !disabled,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
      }),
      Underline,
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: "text-[#F28C28] underline cursor-pointer",
        },
      }),
      Placeholder.configure({
        placeholder,
      }),
    ],
    content: value,
    editorProps: {
      attributes: {
        class:
          "focus:outline-none text-sm text-[#15181D] leading-relaxed [&_h2]:text-xl [&_h2]:font-bold [&_h2]:mt-4 [&_h2]:mb-2 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:mt-3 [&_h3]:mb-1.5 [&_p]:mb-2 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mb-2 [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:mb-2 [&_blockquote]:border-l-4 [&_blockquote]:border-[#F28C28] [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-gray-600 [&_blockquote]:my-3",
        style: `min-height: ${minHeight};`,
      },
    },
    onUpdate: ({ editor: instance }) => {
      onChange?.(instance.getHTML());
    },
  });

  // Sync editable state
  useEffect(() => {
    if (!editor) return;
    editor.setEditable(!disabled);
  }, [editor, disabled]);

  // Sync external value changes (e.g. Reset or API data loaded)
  useEffect(() => {
    if (!editor || editor.isDestroyed) return;
    const nextHtml = typeof value === "string" ? value : "";
    const currentHtml = editor.getHTML();
    if (nextHtml === currentHtml) return;
    if (nextHtml === "" && currentHtml === "<p></p>") return;

    queueMicrotask(() => {
      if (!editor || editor.isDestroyed) return;
      if (editor.getHTML() !== nextHtml) {
        editor.commands.setContent(nextHtml, { emitUpdate: false });
      }
    });
  }, [editor, value]);

  const setLink = () => {
    if (!editor) return;
    const previousUrl = editor.getAttributes("link").href || "";
    const url = window.prompt("Enter URL", previousUrl);
    if (url === null) return;
    if (url.trim() === "") {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
      return;
    }
    editor.chain().focus().extendMarkRange("link").setLink({ href: url.trim() }).run();
  };

  return (
    <div className={className}>
      {label && (
        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2">
          {label}
        </label>
      )}

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white focus-within:border-[#F28C28] transition-colors">
        {/* Toolbar */}
        <div className="flex flex-wrap items-center gap-1 border-b border-gray-200 bg-[#F3F5F9]/80 px-2.5 py-2">
          <ToolbarButton
            title="Undo"
            disabled={!editor?.can().undo() || disabled}
            onClick={() => editor?.chain().focus().undo().run()}
          >
            <Undo2 size={15} />
          </ToolbarButton>
          <ToolbarButton
            title="Redo"
            disabled={!editor?.can().redo() || disabled}
            onClick={() => editor?.chain().focus().redo().run()}
          >
            <Redo2 size={15} />
          </ToolbarButton>

          <span className="mx-1 h-5 w-px bg-gray-300" aria-hidden="true" />

          <ToolbarButton
            title="Heading 2"
            active={!!editor?.isActive("heading", { level: 2 })}
            disabled={disabled}
            onClick={() => editor?.chain().focus().toggleHeading({ level: 2 }).run()}
          >
            <Heading2 size={15} />
          </ToolbarButton>
          <ToolbarButton
            title="Heading 3"
            active={!!editor?.isActive("heading", { level: 3 })}
            disabled={disabled}
            onClick={() => editor?.chain().focus().toggleHeading({ level: 3 }).run()}
          >
            <Heading3 size={15} />
          </ToolbarButton>

          <span className="mx-1 h-5 w-px bg-gray-300" aria-hidden="true" />

          <ToolbarButton
            title="Bold"
            active={!!editor?.isActive("bold")}
            disabled={disabled}
            onClick={() => editor?.chain().focus().toggleBold().run()}
          >
            <Bold size={15} />
          </ToolbarButton>
          <ToolbarButton
            title="Italic"
            active={!!editor?.isActive("italic")}
            disabled={disabled}
            onClick={() => editor?.chain().focus().toggleItalic().run()}
          >
            <Italic size={15} />
          </ToolbarButton>
          <ToolbarButton
            title="Underline"
            active={!!editor?.isActive("underline")}
            disabled={disabled}
            onClick={() => editor?.chain().focus().toggleUnderline().run()}
          >
            <UnderlineIcon size={15} />
          </ToolbarButton>
          <ToolbarButton
            title="Strikethrough"
            active={!!editor?.isActive("strike")}
            disabled={disabled}
            onClick={() => editor?.chain().focus().toggleStrike().run()}
          >
            <Strikethrough size={15} />
          </ToolbarButton>

          <span className="mx-1 h-5 w-px bg-gray-300" aria-hidden="true" />

          <ToolbarButton
            title="Bullet List"
            active={!!editor?.isActive("bulletList")}
            disabled={disabled}
            onClick={() => editor?.chain().focus().toggleBulletList().run()}
          >
            <List size={15} />
          </ToolbarButton>
          <ToolbarButton
            title="Numbered List"
            active={!!editor?.isActive("orderedList")}
            disabled={disabled}
            onClick={() => editor?.chain().focus().toggleOrderedList().run()}
          >
            <ListOrdered size={15} />
          </ToolbarButton>
          <ToolbarButton
            title="Quote"
            active={!!editor?.isActive("blockquote")}
            disabled={disabled}
            onClick={() => editor?.chain().focus().toggleBlockquote().run()}
          >
            <Quote size={15} />
          </ToolbarButton>

          <span className="mx-1 h-5 w-px bg-gray-300" aria-hidden="true" />

          <ToolbarButton
            title="Add Link"
            active={!!editor?.isActive("link")}
            disabled={disabled}
            onClick={setLink}
          >
            <Link2 size={15} />
          </ToolbarButton>
          <ToolbarButton
            title="Remove Link"
            disabled={!editor?.isActive("link") || disabled}
            onClick={() => editor?.chain().focus().unsetLink().run()}
          >
            <Unlink size={15} />
          </ToolbarButton>
        </div>

        {/* Editor Area */}
        <div className="px-4 py-3">
          <EditorContent editor={editor} />
        </div>
      </div>
    </div>
  );
}

