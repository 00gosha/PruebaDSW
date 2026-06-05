# Simulacion de registro de gastos

# Objetivo
Aplicacion desarrollada con Node.js y Express para un registro de gastos. Que nos permite Obtener, buscar, agregar, eliminar y actualizar gastos.

# Tecnologias
- Node.js
- Express

# Instalacion
1. Clonar el repositorio
2. Instalar dependencias: npm install

# Ejecucion
node server.js

# Estrucura Proyecto 

PruebaDSW/
│
├── node_modules/
│
├── public/
│   ├── app.js
│   ├── index.html
│   └── style.css
│
├── src/
│   ├── controladores/
│   │   └── gastos.controlador.js
│   │
│   ├── data/
│   │   └── gastos.js
│   │
│   └── rutas/
│       └── gastos.rutas.js
│
├── app.js
├── package-lock.json
├── package.json
├── README.md
└── server.js

# EndPoint

GET /gastos
GET /gastos/:id
POST /gastos
DELETE /gastos/:id
PUT /gastos/:id

# Pruebas

GET /gastos -> Navegador
GET /gastos/1 -> Navegador
POST /gastos -> Navegador
DELETE /gastos/1 -> Navegador
PUT /gastos/2 -> navegador

# Autor
Benjamin Molina