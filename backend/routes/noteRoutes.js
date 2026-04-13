const express = require('express')
const router = express.Router()

const {
  getNotes,
  addNote,
  editNote,
  removeNote
} = require('../controllers/noteController')

router.get('/', getNotes)
router.post('/', addNote)
router.put('/:id', editNote)
router.delete('/:id', removeNote)

module.exports = router