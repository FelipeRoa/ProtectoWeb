const express = require('express');
const router = express.Router();
const c = require('../control/inciControl');

router.get('/incidencias', c.listar);
router.post('/incidencias', c.crear);
router.put('/incidencias/:id', c.actualizar);
router.delete('/incidencias/:id', c.eliminar);

module.exports = router;