const sop = require('../apartados/sop');

module.exports = {
  listar: (sucursal) => sop.find(sucursal ? {sucursal: Number(sucursal)} : {}),
  buscarPorId: (id) => sop.findById(id),
  crear: (datos) => sop.create(datos),
  actualizar: (id, datos) => sop.findByIdAndUpdate(id, datos, {new: true, runValidators: true}),
  eliminar: (id) => sop.findByIdAndDelete(id),
  resumen: () => sop.aggregate([
    {$group: {_id: '$sucursal', fallas: {$sum: {$cond: [{$eq: ['$estado', 'Funcionando']}, 0, 1]}}}},
    {$sort: {_id: 1}}
  ]),
  marcarEstado: async (sucursal, nombre, estado) => {
    const limpio = nombre.trim();
    const exacto = new RegExp('^' + limpio.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '$', 'i'); //esto se lo pedi a la ia porque ya me mareaba
    const existente = await sop.findOne({sucursal: Number(sucursal), nombre: exacto});
    if (existente)
    {
      existente.estado = estado;
      return existente.save();
    }
    return sop.create({nombre: limpio, estado, sucursal: Number(sucursal)});
  }
};