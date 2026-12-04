require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const usu = require('./apartados/usu');
const sop = require('./apartados/sop');
const inci = require('./apartados/inci');

async function seed()
{
  await mongoose.connect(process.env.MONGODB_URI);
  await usu.deleteMany({});
  await sop.deleteMany({});
  await inci.deleteMany({});

  const clave = await bcrypt.hash('1234', 10);
  await usu.insertMany([
    {nombre: 'Administrador', correo: 'admin@marketops.com', password: clave, rol: 'Administrador', sucursal: 100},
    {nombre: 'Usuario generico 3', correo: 'soporte@marketops.com', password: clave, rol: 'Tecnico', sucursal: 102},
    {nombre: 'Usuario generico 2', correo: 'encargado@marketops.com', password: clave, rol: 'Encargado', sucursal: 101}
  ]);

  await sop.insertMany([
    {nombre: 'Caja Registradora 1', estado: 'Con falla', sucursal: 101},
    {nombre: 'Balanza Digital', estado: 'Funcionando', sucursal: 101},
    {nombre: 'Impresora', estado: 'Fuera de servicio', sucursal: 101},
    {nombre: 'Caja Registradora 1', estado: 'Funcionando', sucursal: 102},
    {nombre: 'Balanza Digital', estado: 'Funcionando', sucursal: 102},
    {nombre: 'Caja Registradora 1', estado: 'Funcionando', sucursal: 103}
  ]);

  await inci.insertMany([
    {sucursal: 101, equipo: 'Caja Registradora 1', estadoEquipo: 'Con falla', descripcion: 'Fallo en la pantalla táctil', fechaReporte: '2026-09-01', fechaResolucion: '2026-09-02'},
    {sucursal: 101, equipo: 'Impresora', estadoEquipo: 'Fuera de servicio', descripcion: 'Fallo en el láser', fechaReporte: '2026-09-10', fechaResolucion: 'Sin resolver'},
    {sucursal: 102, equipo: 'Balanza Digital', estadoEquipo: 'Con falla', descripcion: 'Descalibración en el peso', fechaReporte: '2026-09-05', fechaResolucion: 'En revisión'}
  ]);

  console.log('Seed lista');
  await mongoose.disconnect();
}

seed().catch(err => {console.error(err); process.exit(1);});