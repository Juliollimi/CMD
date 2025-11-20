import express from 'express';
import { logger } from './middlewares/logger.js';

const app = express();

// Middlewares globales
app.use(express.json());
app.use(logger);

// Ruta de prueba
app.get('/hola', (req, res) => {
    res.json({
        mensaje: 'Hola Julio-kun 💗 tu servidor está funcionando.'
    });
});

export default app;
