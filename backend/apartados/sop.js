const mongoose = require('mongoose');

const sopThings = new mongoose.Schema({
  nombre: {type: String, required: true},
  estado: {type: String, enum: ['Funcionando', 'Con falla', 'Fuera de servicio'], default: 'Funcionando'},
  sucursal: {type: Number, required: true}
});

module.exports = mongoose.model('Equipo', sopThings);