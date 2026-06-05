const gastos = require('../data/gastos');

// Obtenemos todos los gastos

const getGastos = (req, res) => {
    res.status(200).json(gastos);
}

//Obtener un gasto mediante la ID
const getGastoById = (req, res) => {
    const gasto = gastos.find(g => g.id === parseInt(req.params.id));
    if (!gasto) {
        return res.status(404).json({mensaje: 'El gasto no existe'});
    }
    res.status(200).json(gasto);
};

//Creacion de un nuevo gasto
const createGasto = (req, res) => {
    const {descripcion, monto, categoria} = req.body;
    //Validacion de error en caso de que el usuario no ingrese todos los campos.
    if (!descripcion || !monto || !categoria) {
        return res.status(400).json({mensaje: 'Todos los campos son obligatorios'});
    }
    //Validacion de error en caso de que el monto no sea un numero o sea un numero menor a 0.
    if (isNaN(monto) || monto <= 0) {
        return res.status(400).json({mensaje: 'El monto debe ser un numero mayor a 0'});
    }
    //En caso de que el usuario no seleccione una categoria.
    if (categoria === ""){
        return res.status(400).json({mensaje: 'Debe seleccionar una categoria'});
    }
    const nuevoGasto = {
        id: gastos.length + 1,
        descripcion,
        monto: parseFloat(monto),
        categoria
    };
    gastos.push(nuevoGasto);
    res.status(201).json(nuevoGasto);
};

//Eliminar un gasto por ID
const borrarGasto = (req, res) => {
    const index = gastos.findIndex(g => g.id === parseInt(req.params.id));
    if (index === -1) {
        return res.status(404).json({mensaje: 'El gasto no existe.'});
    }
    const eliminado = gastos.splice(index, 1);
    res.status(200).json({mensaje: 'Gasto eliminado', gasto: eliminado[0]});
};

//Actualizar un gasto existente por ID
const actualizarGasto = (req, res) => {
    const id = parseInt(req.params.id);
    const {descripcion, monto, categoria} = req.body;

    const gasto = gastos.find(g => g.id === id);
    if (!gasto) {
        return res.status(404).json({mensaje: 'El gasto no existe.'})
    }
    if (!descripcion || !monto || !categoria) {
        return res.status(400).json({mensaje: 'Todos los campos son obligatorios'});
    }
    if (isNaN(monto) || monto <= 0) {
        return res.status(400).json({mensaje: 'El monto debe ser un numero mayor a 0'});
    }
    gasto.descripcion = descripcion;
    gasto.monto = parseFloat(monto);
    gasto.categoria = categoria;

    res.status(200).json({
        mensaje: 'Gasto actualizado',
        gasto
    });
};

module.exports = {getGastos, getGastoById, createGasto, borrarGasto, actualizarGasto};