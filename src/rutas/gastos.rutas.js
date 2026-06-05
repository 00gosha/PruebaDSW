const express = require('express');
const router = express.Router();

const {getGastos, getGastoById, createGasto, borrarGasto, actualizarGasto} = require('../controladores/gastos.controlador');

// GET - Para obtener todos los gastos
router.get('/', getGastos);

//GET por ID
router.get('/:id', getGastoById);

// POST - Para crear un nuevo gasto
router.post('/', createGasto);

// DELETE - Para eliminar un gasto por ID
router.delete('/:id', borrarGasto);

// PUT - Para actualizar un gasto por ID
router.put('/:id', actualizarGasto);

module.exports = router;