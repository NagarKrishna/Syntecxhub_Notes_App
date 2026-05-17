import { useEffect, useState } from "react";
import NoteForm from "./components/NoteForm";
import NotesList from "./components/NotesList";

function App() {
  const [notes, setNotes] = useState(() => {
    const savedNotes = localStorage.getItem("notes");
    return savedNotes ? JSON.parse(savedNotes) : [];
  });

  const [editNote, setEditNote] = useState(null);

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const addNote = (text) => {
    const newNote = {
      id: Date.now(),
      text,
    };

    setNotes([newNote, ...notes]);
  };

  const deleteNote = (id) => {
    const updatedNotes = notes.filter((note) => note.id !== id);
    setNotes(updatedNotes);
  };

  const updateNote = (text) => {
    const updatedNotes = notes.map((note) =>
      note.id === editNote.id ? { ...note, text } : note
    );

    setNotes(updatedNotes);
    setEditNote(null);
  };

  return (
    <div className="container">
      <h1 className="title">Notes App</h1>

      <NoteForm
        addNote={addNote}
        updateNote={updateNote}
        editNote={editNote}
      />

      <NotesList
        notes={notes}
        deleteNote={deleteNote}
        setEditNote={setEditNote}
      />
    </div>
  );
}

export default App;