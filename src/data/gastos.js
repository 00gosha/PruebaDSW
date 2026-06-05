//Cree una lista de gastos simulando una "Base de datos". Es solo para el momento de ingresar a mi Ruta GET, nos muestre algo. Ya que podemos ingresar gastos en la pagina.
const gastos = [
    {
        id: 1,
        descripcion: 'Supermercado',
        monto: 15000,
        categoria: 'Alimentacion'
    },
    {
        id: 2,
        descripcion: 'Uber',
        monto: 5000,
        categoria: 'Transporte'
    },
    {
        id: 3,
        descripcion: 'Netflix',
        monto: 1200,
        categoria: 'Entretenimiento'
    }
];

module.exports = gastos;