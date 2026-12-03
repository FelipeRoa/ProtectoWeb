require('dotenv').config();
const express = require('express');
const cors = require('cors');
const conectarBD = require('./bd');
const usuRutes = require('./rutas/usuRuta');
const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => res.json({mensaje: 'API MarketOps funcionando omg'}));
app.use('/', usuRutes);

conectarBD()
  .then(() => {
    app.listen(process.env.PORT, () =>
      console.log('API en puerto ' + process.env.PORT)
    );
  })
  .catch(err => console.error('Error al conectar:', err.message));