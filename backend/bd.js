const mongoose = require('mongoose');

async function conectarBD()
{
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Conectado MongoDB');
}

module.exports = conectarBD;