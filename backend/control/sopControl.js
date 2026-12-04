const sopo = require('../cosos/sopCosos');

function manejarError(res, err)
{
  if (err.status) return res.status(err.status).json({error: err.mensaje});
  if (err.name === 'ValidationError') return res.status(400).json({error: err.message});
  console.error(err);
  res.status(500).json({error: 'Error interno del servidor'});
}

exports.listar = async (req, res) => {
  try {res.json(await sopo.listar(req.query.sucursal));}
  catch (err) {manejarError(res, err);}
};

exports.crear = async (req, res) => {
  try {res.status(201).json(await sopo.crear(req.body));}
  catch (err) {manejarError(res, err);}
};

exports.actualizar = async (req, res) => {
  try {res.json(await sopo.actualizar(req.params.id, req.body));}
  catch (err) {manejarError(res, err);}
};

exports.eliminar = async (req, res) => {
  try {await sopo.eliminar(req.params.id); res.json({mensaje: 'Equipo eliminado'});}
  catch (err) {manejarError(res, err);}
};

exports.resumen = async (req, res) => {
  try {res.json(await sopo.resumen());}
  catch (err) {manejarError(res, err);}
};