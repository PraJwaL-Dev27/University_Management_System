const r = require('express').Router();
const c = require('../controllers/attendanceController');
const { protect } = require('../middleware/auth');

// CREATE
r.post('/', protect, c.create);

// READ
r.get('/', protect, c.getAll);

// 🔥 UPDATE (MISSING → ADD THIS)
r.put('/:id', protect, c.update);

// 🔥 DELETE (OPTIONAL)
r.delete('/:id', protect, c.delete);

module.exports = r;