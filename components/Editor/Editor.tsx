"use client";
import { EditorContent, useEditor } from "@tiptap/react";
import { StarterKit } from "@tiptap/starter-kit";
import Toolbar from "./Toolbar";
export default function Editor() {
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [StarterKit],
    content: `
 
    `,
  });

  return (
    <div>
      <Toolbar />
      <EditorContent editor={editor} />
    </div>
  );
}
