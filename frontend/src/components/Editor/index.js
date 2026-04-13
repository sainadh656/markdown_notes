import React from 'react'
import './index.css'

function Editor({ note, onChange, onSave,darkMode }) {
  const handleChange = (field, value) => {
    onChange({ ...note, [field]: value })
  }

  return (
    <div className={`editor ${darkMode ? 'dark' : ''}`}>
      <div className='editbtn-container'>
        <h1>Editor</h1>
        <button className='editbtn' onClick={() => onSave(note)}>Save</button>
      </div>
      <input
        value={note.title}
        onChange={(e) => handleChange('title', e.target.value)}
        placeholder="Title"
      />

      <textarea
        value={note.content}
        onChange={(e) => handleChange('content', e.target.value)}
        placeholder="Write markdown..."
      />

    </div>
  )
}

export default Editor