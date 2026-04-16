const r = require('express').Router();
const c = require('../controllers/studentController');

// ❌ REMOVE protect & authorize

r.post('/', c.create);
r.get('/', c.getAll);
r.put('/:id', c.update);
r.delete('/:id', c.delete);

module.exports = r;