const inci = require('../apartados/inci');

module.exports = {
  listar: () => inci.find().sort({_id: -1}),
  buscarPorId: (id) => inci.findById(id),
  crear: (datos) => inci.create(datos),
  actualizar: (id, datos) => inci.findByIdAndUpdate(id, datos, {new: true}),
  eliminar: (id) => inci.findByIdAndDelete(id)
};