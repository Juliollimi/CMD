import mongoose from 'mongoose';

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function connectDB(uri, { retries = 5, delayMs = 2000 } = {}) {
  if (!uri) {
    throw new Error('MONGODB_URI no esta configurado');
  }

  // Ya conectado
  if (mongoose.connection.readyState === 1) return mongoose.connection;

  let attempt = 0;
  while (attempt <= retries) {
    try {
      await mongoose.connect(uri, {
        autoIndex: true,
      });
      console.log('Conectado a MongoDB');
      return mongoose.connection;
    } catch (err) {
      attempt += 1;
      console.error(
        `Intento ${attempt} fallido al conectar a MongoDB: ${err.message}`
      );
      if (attempt > retries) throw err;
      await sleep(delayMs);
    }
  }
}
