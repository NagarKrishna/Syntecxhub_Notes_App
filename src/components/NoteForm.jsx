import { useEffect, useRef, useState } from "react";

function NoteForm({ addNote, updateNote, editNote }) {
  const [input, setInput] = useState("");

  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  useEffect(() => {
    if (editNote) {
      setInput(editNote.text);
      inputRef.current.focus();
    }
  }, [editNote]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!input.trim()) return;

    if (editNote) {
      updateNote(input);
    } else {
      addNote(input);
    }

    setInput("");
    inputRef.current.focus();
  };

  return (
    <form className="note-form" onSubmit={handleSubmit}>
      <input
        ref={inputRef}
        type="text"
        placeholder="Write a note..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button type="submit">
        {editNote ? "Update" : "Add"}
      </button>
    </form>
  );
}

export default NoteForm;