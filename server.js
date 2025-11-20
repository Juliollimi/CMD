import 'dotenv/config';
import app from './src/app.js';
import { connectDB } from './src/config/db.js';

const PORT = process.env.PORT || 4000;
const MONGODB_URI = process.env.MONGODB_URI;

async function bootstrap() {
  try {
    if (!MONGODB_URI) {
      console.warn('MONGODB_URI no definido; el servidor iniciara sin base de datos.');
    } else {
      // Reintentos para esperar a que la BD este lista
      await connectDB(MONGODB_URI, { retries: 10, delayMs: 2000 });
    }
  } catch (err) {
    console.error(
      'No se pudo conectar a MongoDB despues de reintentos. El servidor arrancara sin DB:',
      err.message
    );
  }

  app.listen(PORT, () => {
    console.log(`Servidor listo en http://localhost:${PORT}`);
  });
}

bootstrap();
