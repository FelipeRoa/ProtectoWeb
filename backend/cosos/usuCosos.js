const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const repo = require('../dir/usuDir');

async function listar()
{
  return repo.listar();
}
// 400 peticion mal hecha
// 409 conflicto
// 401 No autorizado
// 404 no encontrado
async function crear(datos)
{
  const {nombre, correo, password, rol, sucursal} = datos;
  if (!nombre || !correo || !password || !rol || !sucursal)
  {
    throw {status: 400, mensaje: 'Faltan campos obligatorios'};
  }
  if (await repo.buscarPorCorreo(correo))
  {
    throw {status: 409, mensaje: 'Ya existe un usuario con ese correo'};
  }
  const hash = await bcrypt.hash(password, 10);
  const usuario = await repo.crear({nombre, correo, password: hash, rol, sucursal});
  const { password: _, ...sinPassword } = usuario.toObject();
  return sinPassword;
}
// yo cuando actualizo .-.
async function actualizar(id, datos)
{
  const {nombre, correo, rol, sucursal, password} = datos;
  const cambios = {nombre, correo, rol, sucursal};
  if (password)
  {
    cambios.password = await bcrypt.hash(password, 10);
  }
  Object.keys(cambios).forEach(k => cambios[k] === undefined && delete cambios[k]);
  const usuario = await repo.actualizar(id, cambios);
  if (!usuario) throw {status: 404, mensaje: 'Usuario no encontrado'};
  return usuario;
}

async function eliminar(id)
{
  const usuario = await repo.eliminar(id);
  if (!usuario) throw {status: 404, mensaje: 'Usuario no encontrado'};
}

async function login(correo, password)
{
  if (!correo || !password)
  {
    throw {status: 400, mensaje: 'Correo y contraseña son obligatorios'};
  }
  const usuario = await repo.buscarPorCorreo(correo);
  if (!usuario || !(await bcrypt.compare(password, usuario.password)))
  {
    throw {status: 401, mensaje: 'Correo o contraseña incorrectos'};
  }
  const token = jwt.sign(
    {id: usuario._id, rol: usuario.rol},
    process.env.JWT_SECRET,
    {expiresIn: '2h'}
  );
  return {token, rol: usuario.rol, nombre: usuario.nombre, sucursal: usuario.sucursal};
}

module.exports = {listar, crear, actualizar, eliminar, login};