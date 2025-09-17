import React, { useState } from "react";

function NotesList({ notes, deleteNote, editNote }) {
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");

  const startEdit = (note) => {
    setEditId(note.id);
    setEditTitle(note.title);
    setEditContent(note.content);
  };

  const handleEditSave = () => {
    editNote(editId, { title: editTitle, content: editContent });
    setEditId(null);
    setEditTitle("");
    setEditContent("");
  };

  return (
    <div className="row">
      {notes.map((note) => (
        <div className="col-12 col-md-4 mb-4" key={note.id}>
          <div className="card h-100">
            <div className="card-body">
              {editId === note.id ? (
                <>
                  <input
                    type="text"
                    className="form-control mb-2"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                  />
                  <textarea
                    className="form-control mb-2"
                    value={editContent}
                    onChange={(e) => setEditContent(e.target.value)}
                  />
                  <button
                    className="btn btn-success btn-sm me-2"
                    onClick={handleEditSave}
                  >
                    Save
                  </button>
                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={() => setEditId(null)}
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <>
                  <h5 className="card-title">{note.title}</h5>
                  <p className="card-text">{note.content}</p>
                  <button
                    className="btn btn-warning btn-sm me-2"
                    onClick={() => startEdit(note)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => deleteNote(note.id)}
                  >
                    Delete
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default NotesList;