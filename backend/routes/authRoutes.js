const r = require('express').Router();
const c = require('../controllers/authController');

// ✅ CHECK THESE FUNCTIONS EXIST
r.post('/register', c.register);
r.post('/login', c.login);

module.exports = r;