import React from 'react'
import './index.css'

function NotesList({ notes, onSelect, onDelete, onCreate, darkMode, setDarkMode }) {
  return (
    <div className={`sidebar ${darkMode ? 'dark' : ''}`}>
      <div>
        <h1 className='heading'>Notes</h1>
        <button
          className="toggle-btn"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? 'Light' : 'Dark'}
        </button>
      </div>
      <button className="addnotesbtn" onClick={onCreate}>+ New Note</button>

      {notes.map(note => (
        <div key={note.id} className="note-item" onClick={() => onSelect(note)}>
          <div className='list-container'>
            <h4>{note.title}</h4>
            <button className='editsbtn' onClick={() => onSelect(note)}>Edit</button>
          </div>
          <button className='deletebtn' onClick={() => onDelete(note.id)}>Delete</button>
        </div>
      ))}
    </div>
  )
}

export default NotesList