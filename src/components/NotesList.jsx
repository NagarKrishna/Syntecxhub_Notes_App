import NoteItem from "./NoteItem";

function NotesList({ notes, deleteNote, setEditNote }) {
  return (
    <div className="notes-list">
      {notes.length === 0 ? (
        <p className="empty">No notes available</p>
      ) : (
        notes.map((note) => (
          <NoteItem
            key={note.id}
            note={note}
            deleteNote={deleteNote}
            setEditNote={setEditNote}
          />
        ))
      )}
    </div>
  );
}

export default NotesList;