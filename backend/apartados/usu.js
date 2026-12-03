const mongoose = require('mongoose');

const usuThings = new mongoose.Schema({
  nombre: {type: String, required: true},
  correo: {type: String, required: true, unique: true},
  password: {type: String, required: true},
  rol: {type: String, enum: ['Encargado', 'Tecnico', 'Administrador'], required: true},
  sucursal: {type: Number, required: true}
});

module.exports = mongoose.model('Usuario', usuThings);