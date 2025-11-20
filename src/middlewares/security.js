import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100, // máx. peticiones por ventana
  standardHeaders: true,
  legacyHeaders: false,
});

export function securityMiddlewares(app) {
  app.use(helmet());
  app.use(cors());
  app.use(limiter);
}
