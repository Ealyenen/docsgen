import React, { useRef, useState } from "react";
import { parseToHtml, parseToMd } from "./parser";
import "./textEditor.css";

interface Props {
  label?: string;
  value?: string;
  onChange?: (e: string) => void;
}

const TextEditor: React.FC<Props> = ({ label, value, onChange }) => {
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const [md, setMd] = useState(parseToMd(value || ""));

  const handleChange = (newMd: string) => {
    setMd(newMd);

    const html = parseToHtml(newMd);
    onChange?.(html);
  };

  const insertAround = (before: string, after: string = "") => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;

    const selectedText = md.slice(start, end);

    let newText = "";

    if (start === end) {
      newText = md.slice(0, start) + before + after + md.slice(end);

      handleChange(newText);

      setTimeout(() => {
        textarea.selectionStart = textarea.selectionEnd = start + before.length;
        textarea.focus();
      }, 0);
    } else {
      newText =
        md.slice(0, start) + before + selectedText + after + md.slice(end);

      handleChange(newText);

      setTimeout(() => {
        textarea.selectionStart = start + before.length;
        textarea.selectionEnd = end + before.length;
        textarea.focus();
      }, 0);
    }
  };

  const insertHeading = (level: number) => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;

    const prefix = "#".repeat(level) + " ";

    const newText = md.slice(0, start) + prefix + md.slice(start);

    handleChange(newText);

    setTimeout(() => {
      textarea.selectionStart = textarea.selectionEnd = start + prefix.length;
      textarea.focus();
    }, 0);
  };

  return (
    <>
      <div
        className="text-editor"
        style={{ display: "flex", flexDirection: "column", gap: 10 }}
      >
        <label>{label}</label>
        <div style={{ display: "flex", gap: 5 }}>
          <button onClick={() => insertHeading(1)}>H1</button>
          <button onClick={() => insertHeading(2)}>H2</button>

          <button onClick={() => insertAround("*", "*")}>span</button>

          <button onClick={() => insertAround("~~~", "~~~")}>code</button>
        </div>

        <div style={{ display: "flex", gap: 20 }}>
          <textarea
            ref={textareaRef}
            value={md}
            onChange={(e) => handleChange(e.target.value)}
          />
        </div>
      </div>
    </>
  );
};
export default TextEditor;
