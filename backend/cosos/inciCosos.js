const repo = require('../dir/inciDir');
const sopRepo = require('../dir/sopDir');
async function listar()
{
  return repo.listar();
}

// 400 peticion mal hecha
// 404 no encontrado
async function crear(datos)
{
  const {sucursal, equipo, estadoEquipo, descripcion, fechaReporte, fechaResolucion} = datos;
  if (!sucursal || !equipo || !estadoEquipo || !descripcion)
  {
    throw {status: 400, mensaje: 'Faltan campos obligatorios'};
  }
  if (!['Funcionando', 'Con falla', 'Fuera de servicio'].includes(estadoEquipo))
  {
    throw {status: 400, mensaje: 'Estado de equipo no valido'};
  }
  const incidencia = await repo.crear({
    sucursal,
    equipo,
    estadoEquipo,
    descripcion,
    fechaReporte: fechaReporte || new Date().toISOString().split('T')[0],
    fechaResolucion: fechaResolucion || 'Sin resolver'
  });
  await sopRepo.marcarEstado(sucursal, equipo, estadoEquipo);
  return incidencia;
}

async function actualizar(id, datos)
{
  const incidencia = await repo.actualizar(id, datos);
  if (!incidencia) throw {status: 404, mensaje: 'Incidencia no encontrada'};
  return incidencia;
}

async function eliminar(id)
{
  const incidencia = await repo.eliminar(id);
  if (!incidencia) throw {status: 404, mensaje: 'Incidencia no encontrada'};
}

module.exports = {listar, crear, actualizar, eliminar};