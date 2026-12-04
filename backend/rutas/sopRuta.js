const express = require('express');
const router = express.Router();
const c = require('../control/sopControl');

router.get('/sucursales', c.resumen);
router.get('/equipos', c.listar);
router.post('/equipos', c.crear);
router.put('/equipos/:id', c.actualizar);
router.delete('/equipos/:id', c.eliminar);
module.exports = router;