function NoteItem({ note, deleteNote, setEditNote }) {
  return (
    <div className="note-card">
      <p>{note.text}</p>

      <div className="buttons">
        <button
          className="edit-btn"
          onClick={() => setEditNote(note)}
        >
          Edit
        </button>

        <button
          className="delete-btn"
          onClick={() => deleteNote(note.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default NoteItem;