import React from "react";

function Header({ notesCount }) {
  return (
    <div className="mb-4">
      <h1 className="display-4">Notes App</h1>
      <p className="lead">Total Notes: {notesCount}</p>
      <hr />
    </div>
  );
}

export default Header;