import express from 'express';

import pqrsRoutes from './router/pqrs.router.js';

const app = express();
const PORT = 3000;

// Middlewares necesarios para entender JSON en las peticiones del cliente
app.use(express.json());

// Ruta base para el módulo PQRS
app.use('/pqrs', pqrsRoutes);

// Inicio del servidor
app.listen(PORT,"0.0.0.0", () => {
    console.log(`Servidor API REST ejecutándose en http://localhost:${PORT}`);
});