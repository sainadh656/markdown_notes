const Note = require('../models/noteModel')

// GET
exports.getNotes = (req, res) => {
  const notes = Note.getAllNotes()
  res.json(notes)
}

// POST
exports.addNote = (req, res) => {
  const { title, content } = req.body

  if (!title || content === undefined) {
    return res.status(400).json({ error: "Missing fields" })
  }

  const result = Note.createNote(title, content)

  res.json({ id: result.lastInsertRowid })   // ✅ important
}

// PUT
exports.editNote = (req, res) => {
  const { title, content } = req.body

  Note.updateNote(req.params.id, title, content)

  res.json({ message: "updated" })
}

// DELETE
exports.removeNote = (req, res) => {
  Note.deleteNote(req.params.id)

  res.json({ message: "deleted" })
}