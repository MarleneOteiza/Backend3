import express from 'express';
import healthRouter from './routes/health.router.js';
import productsRouter from './routes/products.router.js';
import { env } from './config/env.js';
import { errorHandler } from './middlewares/errorHandler.js';
import { requestLogger } from './middlewares/requestLogger.js';
import { cacheControl } from './middlewares/cacheControl.js';
import compression from 'compression';
import { requestId } from './middlewares/requestId.js';
import metricsRouter from './routes/metrics.router.js';
import debugRouter from './routes/debug.router.js';
import docsRouter from './routes/docs.router.js';
import authRouter from './routes/auth.router.js';
import adoptionRouter from './routes/adoption.router.js';

const app = express();

// Middleware siempre continuan su ejecución con next(), a menos que se cumpla una condición específica, como en el caso del modo mantenimiento, donde se responde con un estado 503 y no se llama a next(), deteniendo así el flujo normal de la aplicación y evitando que se ejecuten los endpoints posteriores.
//Bloque 1 - middleware de config
app.use(compression()); // Comprime las respuestas para mejorar el rendimiento, especialmente en endpoints que devuelven grandes cantidades de datos, como la lista de productos.
app.use(express.json());
app.use(requestId);
app.use(requestLogger);
app.use(cacheControl);

//Bloque 2 - middleware para estado de mantenimiento
// Modo mantenimiento para deshabilitar el resto de los endpoints, si no hay modo mantenimiento, se ejecuta el next() para continuar con el flujo normal de la aplicación
app.use((req, res, next)=> {
  if(env.maintenance) return res.status(503).json({ status: "maintenance" });

  next();
});

//Bloque 3 - endpoints
app.use('/api/health', healthRouter);
app.use('/api/products', productsRouter);
app.use('/api/auth', authRouter);
app.use('/api/metrics', metricsRouter);
app.use('/api/adoptions', adoptionRouter);

if(!env.isProd || env.enableDocs){
  app.use('/api/debug', debugRouter);
  app.use('/api/docs', docsRouter);
};

//Bloque 4 - middleware para errores
app.use(errorHandler)

export default app;