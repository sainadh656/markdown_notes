# Markdown Notes Application

A full-stack Markdown Notes App built with React and Node.js.
Supports real-time preview, CRUD operations, and clean UI.

---

## Features

* Create, edit, delete notes
* Live Markdown preview (split screen)
* Persistent storage using SQLite
* Dark mode toggle
* Clean architecture

---

## Tech Stack

| Layer    | Technology        |
| -------- | ----------------- |
| Frontend | React.js          |
| Backend  | Node.js + Express |
| Database | SQLite            |
| Styling  | CSS               |

---

## Project Structure

```
markdown-notes/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── App.js
│   │   └── App.css
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── database/
│   └── server.js
```

---

##  Setup Instructions

### Clone Repository

```
git clone https://github.com/your-username/markdown-notes-app.git
cd markdown-notes-app
```

---

### Backend Setup

```
cd backend
npm install
node server.js
```

Server runs on:

```
http://localhost:5000
```

---

### Database Setup

Make sure SQLite DB is created:

```
mkdir database
```

Run:

```
sqlite3 database/notes.db
```

Then:

```
CREATE TABLE notes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  content TEXT NOT NULL
);
```

---

### Frontend Setup

```
cd frontend
npm install
npm start
```

App runs on:

```
http://localhost:3000
```

---

### API Endpoints

| Method | Endpoint   | Description   |
| ------ | ---------- | ------------- |
| GET    | /notes     | Get all notes |
| POST   | /notes     | Create note   |
| PUT    | /notes/:id | Update note   |
| DELETE | /notes/:id | Delete note   |

---
