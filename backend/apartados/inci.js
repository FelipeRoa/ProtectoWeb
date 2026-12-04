const mongoose = require('mongoose');

const inciThings = new mongoose.Schema({
  sucursal: {type: Number, required: true},
  equipo: {type: String, required: true},
  estadoEquipo: {type: String, required: true},
  descripcion: {type: String, required: true},
  fechaReporte: {type: String, required: true},
  fechaResolucion: {type: String, default: 'Sin resolver'}
});

module.exports = mongoose.model('Incidencia', inciThings);