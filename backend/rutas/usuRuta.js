const express = require('express');
const router = express.Router();
const c = require('../control/usuControl');

router.post('/auth/login', c.login);

router.get('/usuarios', c.listar);
router.post('/usuarios', c.crear);
router.put('/usuarios/:id', c.actualizar);
router.delete('/usuarios/:id', c.eliminar);

module.exports = router;