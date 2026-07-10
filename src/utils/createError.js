// Centralizamos el mensaje de error con esta función para evitar repetir código cada vez que queramos lanzar un error personalizado.
// Esta función recibe un mensaje y un código de estado (por defecto 500) y devuelve un objeto de error con esa información.

export function createError(message, statusCode = 500){
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};