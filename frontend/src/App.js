import React, { useEffect, useState } from 'react'
import axios from 'axios'

import NotesList from './components/NotesList'
import Editor from './components/Editor'
import Preview from './components/Preview'
import './App.css';

const API = 'http://localhost:5000/notes'
/* http://localhost:5000/notes */

function App() {
  const [notes, setNotes] = useState([])
  const [selectedNote, setSelectedNote] = useState(null)
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    fetchNotes()
  }, [])

  const fetchNotes = async () => {
    const res = await axios.get(API)
    setNotes(res.data)
  }

  const createNote = async () => {
    const res = await axios.post(API, {
      title: 'New Note',
      content: ''
    })
    fetchNotes()
    setSelectedNote({ id: res.data.id, title: '', content: '' })
  }

  const updateNote = async (note) => {
    await axios.put(`${API}/${note.id}`, note)
    fetchNotes()
  }

  const deleteNote = async (id) => {
    await axios.delete(`${API}/${id}`)
    fetchNotes()
    setSelectedNote(null)
  }

  return (
    <div className={`container ${darkMode ? 'dark' : ''}`}>
      
      <NotesList
        notes={notes}
        onSelect={setSelectedNote}
        onDelete={deleteNote}
        onCreate={createNote}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      {selectedNote && (
        <>
          <Editor
            note={selectedNote}
            onChange={setSelectedNote}
            onSave={updateNote}
            darkMode={darkMode}
          />
          <Preview content={selectedNote.content} darkMode={darkMode} />
        </>
      )}
    </div>
  )
}

export default App