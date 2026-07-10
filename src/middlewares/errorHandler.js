// Middleware para manejar errores en la aplicación.
// Cuando tiene 4 valores (err, req, res, next), Express lo reconoce como un middleware de manejo de errores.
// Este middleware se encarga de capturar cualquier error que ocurra en la aplicación y enviar una respuesta adecuada al cliente con el mensaje de error y el código de estado correspondiente.

export function errorHandler(err, req, res, next){
  const statusCode = err.statusCode || 500; // Si el error tiene un statusCode definido, se utiliza ese código, de lo contrario se asigna 500 (Internal Server Error) por defecto.

  return res.status(statusCode).json({
    status: 'error',
    message: err.message || 'Internal server error'
  });
};