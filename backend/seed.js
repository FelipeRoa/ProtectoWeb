require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const usu = require('./apartados/usu');

async function seed()
{
  await mongoose.connect(process.env.MONGODB_URI);
  await usu.deleteMany({});

  const clave = await bcrypt.hash('1234', 10);
  await usu.insertMany([
    {nombre: 'Administrador', correo: 'admin@marketops.com', password: clave, rol: 'Administrador', sucursal: 100},
    {nombre: 'Usuario generico 3', correo: 'soporte@marketops.com', password: clave, rol: 'Tecnico', sucursal: 102},
    {nombre: 'Usuario generico 2', correo: 'encargado@marketops.com', password: clave, rol: 'Encargado', sucursal: 101}
  ]);

  console.log('Seed lista');
  await mongoose.disconnect();
}

seed().catch(err => {console.error(err); process.exit(1);});