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
    if (!descripcion || !monto || !categoria) {
        return res.status(400).json({mensaje: 'Todos los campos son obligatorios'});
    }
    if (isNaN(monto) || monto <= 0) {
        return res.status(400).json({mensaje: 'El monto debe ser un numero mayor a 0'});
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

module.exports = {getGastos, getGastoById, createGasto, borrarGasto};