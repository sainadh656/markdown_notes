const Database = require('better-sqlite3')

// ✅ correct setup
const db = new Database('./database/notes.db')

console.log("DB connected")


db.prepare(`
  CREATE TABLE IF NOT EXISTS notes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    content TEXT
  )
`).run()

module.exports = db