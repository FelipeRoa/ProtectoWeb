const repo = require('../dir/sopDir');

async function listar(sucursal)
{
  return repo.listar(sucursal);
}
// 400 peticion mal hecha
// 404 no encontrado
async function crear(datos)
{
  const {nombre, estado, sucursal} = datos;
  if (!nombre || !sucursal)
  {
    throw {status: 400, mensaje: 'Faltan campos obligatorios'};
  }
  return repo.crear({nombre, estado, sucursal});
}

async function actualizar(id, datos)
{
  const equipo = await repo.actualizar(id, datos);
  if (!equipo) throw {status: 404, mensaje: 'Equipo no encontrado'};
  return equipo;
}

async function eliminar(id)
{
  const equipo = await repo.eliminar(id);
  if (!equipo) throw {status: 404, mensaje: 'Equipo no encontrado'};
}

async function resumen()
{
  const datos = await repo.resumen();
  return datos.map(d => ({
    numero: d._id,
    nombre: 'Sucursal ' + d._id,
    fallas: d.fallas,
    gravedad: d.fallas === 0 ? 'Sin falla' : (d.fallas < 3 ? 'Media' : 'Alta')
  }));
}

module.exports = {listar, crear, actualizar, eliminar, resumen};