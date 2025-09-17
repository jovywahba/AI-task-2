import React, { useState } from "react";
import Header from "./components/Header";
import NoteForm from "./components/NoteForm";
import NotesList from "./components/NotesList";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [notes, setNotes] = useState([]);

  // Add note
  const addNote = (note) => {
    setNotes([...notes, { ...note, id: Date.now() }]);
  };

  // Delete note
  const deleteNote = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  // Edit note
  const editNote = (id, updatedNote) => {
    setNotes(
      notes.map((note) =>
        note.id === id ? { ...note, ...updatedNote } : note
      )
    );
  };

  return (
    <div className="container mt-4">
      <Header notesCount={notes.length} />
      <NoteForm addNote={addNote} />
      <NotesList notes={notes} deleteNote={deleteNote} editNote={editNote} />
    </div>
  );
}

export default App;