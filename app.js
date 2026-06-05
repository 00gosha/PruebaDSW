const express = require('express');
const app = express();

app.use(express.json());
app.use(express.static('public'));

//Declaramos ruta
const gastosRouter = require('./src/rutas/gastos.rutas');
app.use('/gastos', gastosRouter);

//En caso de un error en el servidor envia el mensaje de HTTP 500
app.use((err, req, res, next) => {
    console.error(err.message);
    res.status(500).json({mensaje: 'Error en el servidor'});
});

module.exports = app;