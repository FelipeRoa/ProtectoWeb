const dirss = require('../cosos/usuCosos');
// 500 error interno del servidor
// 201 (sale bien/good ending)
function manejarError(res, err)
{
  if (err.status) return res.status(err.status).json({error: err.mensaje});
  console.error(err);
  res.status(500).json({error: 'Error interno del servidor'});
}

exports.listar = async (req, res) => {
  try {res.json(await dirss.listar());}
  catch (err) {manejarError(res, err);}
};

exports.crear = async (req, res) => {
  try {res.status(201).json(await dirss.crear(req.body));}
  catch (err) {manejarError(res, err);}
};

exports.actualizar = async (req, res) => {
  try {res.json(await dirss.actualizar(req.params.id, req.body));}
  catch (err) {manejarError(res, err);}
};

exports.eliminar = async (req, res) => {
  try {await dirss.eliminar(req.params.id); res.json({mensaje: 'Usuario eliminado'});}
  catch (err) {manejarError(res, err);}
};

exports.login = async (req, res) => {
  try {res.json(await dirss.login(req.body.correo, req.body.password));}
  catch (err) {manejarError(res, err);}
};