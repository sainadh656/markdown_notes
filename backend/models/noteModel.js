const db = require('../config/db')

// GET all
exports.getAllNotes = () => {
  return db.prepare("SELECT * FROM notes ORDER BY id DESC").all()
}

// CREATE
exports.createNote = (title, content) => {
  return db
    .prepare("INSERT INTO notes (title, content) VALUES (?, ?)")
    .run(title, content)
}

// UPDATE
exports.updateNote = (id, title, content) => {
  return db
    .prepare("UPDATE notes SET title=?, content=? WHERE id=?")
    .run(title, content, id)
}

// DELETE
exports.deleteNote = (id) => {
  return db
    .prepare("DELETE FROM notes WHERE id=?")
    .run(id)
}