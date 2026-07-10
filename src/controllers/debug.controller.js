import { successResponse } from "../utils/apiResponse.js";

// funciones para el router de debug, que solo se cargará en modo desarrollo, para evitar exponer información sensible o funcionalidades que podrían afectar el rendimiento en producción.

// Función controladora para obtener información del proceso, como el PID, la versión de Node.js, la plataforma y el tiempo de actividad. Esta información puede ser útil para monitorear el estado del servidor y diagnosticar problemas.
export function getProcessInfo(req, res) {
  return successResponse(res, {
    message: 'Process info',
    payload: {
      pid: process.pid,
      nodeVersion: process.version,
      platform: process.platform,
      uptime: process.uptime()
    }
  });
}

//funcion para simular una tarea pesada
export function blockCpu(req, res) {
  const duration = Number(req.query.duration) || 3000;
  const start = Date.now();

  while( Date.now() - start < duration ) {
    //tarea bloqueante
  }

  return successResponse(res, {
    message: 'Task completed',
    payload: {
      pid: process.pid, // Incluimos el PID para identificar qué proceso ha manejado la solicitud, lo que es útil en entornos con múltiples instancias o procesos.
      durationMs: Date.now() - start
    }
  });
}