import express from 'express';
import { logger } from './middlewares/logger.js';
import { errorHandler } from './middlewares/errorHandler.js';
import { securityMiddlewares } from './middlewares/security.js';
import authRoutes from './routes/auth.routes.js';
import userRoutes from './routes/user.routes.js';

const app = express();

app.use(express.json());
app.use(logger);
securityMiddlewares(app);

// Aqui solo conectamos rutas y middlewares principales
app.use('/auth', authRoutes);
app.use('/users', userRoutes);

// Manejo centralizado de errores
app.use(errorHandler);

export default app;
