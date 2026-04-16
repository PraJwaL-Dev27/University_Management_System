const r = require('express').Router();
const c = require('../controllers/resultController');
const { protect } = require('../middleware/auth');

r.post('/', protect, c.create);
r.get('/', protect, c.getAll);
r.put('/:id', protect, c.update);
r.delete('/:id', protect, c.delete);

module.exports = r;