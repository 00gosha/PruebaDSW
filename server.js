//Creamos el servidor
const app = require('./app');

//Declaramos el valor de nuestro puerto
const PORT = 3000;

//Le decimos a nuestra aplicacion, que escuche el puerto 3000
app.listen(PORT, () => {
    console.log(`Servidor escuchando en el puerto http://localhost:${PORT}`);
});