"use client";
import { EditorContent, useEditor } from "@tiptap/react";
import { StarterKit } from "@tiptap/starter-kit";
import Headings from "./Headings";
export default function Editor() {
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [StarterKit],
    content: `
 
    `,
  });

  return (
    <div>
      <Headings />
      <EditorContent editor={editor} />
    </div>
  );
}
