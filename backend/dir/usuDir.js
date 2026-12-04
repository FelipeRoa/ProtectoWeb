const usu = require('../apartados/usu');

module.exports = {
  listar: () => usu.find().select('-password'),
  buscarPorId: (id) => usu.findById(id).select('-password'),
  buscarPorCorreo: (correo) => usu.findOne({correo}),
  crear: (datos) => usu.create(datos),
  actualizar: (id, datos) => usu.findByIdAndUpdate(id, datos, {new: true, runValidators: true}).select('-password'),
  eliminar: (id) => usu.findByIdAndDelete(id)
};