import jwt from 'jsonwebtoken';

import { env } from '../config/env.js';
import { createError } from '../utils/createError.js';

// middleware para autenticar y autorizar a los usuarios en la aplicación.
// Se utiliza para proteger rutas que requieren autenticación y autorización, asegurando que solo los usuarios con los permisos adecuados puedan acceder a ciertos recursos.


// guardamos el token de postman en el authHeader, y lo enviamos en cada request para que el middleware pueda verificarlo y permitir o denegar el acceso a los endpoints protegidos.
export function authenticate(req, res, next){
  const authHeader = req.headers.authorization;

  if(!authHeader){
    return next(createError('Token is required', 401));
  }

  //Bearer jasdkk1123123123
  // para separar el tipo de token (Bearer) del token en sí, se utiliza el método split(' ') para dividir la cadena en dos partes: el tipo y el token. Esto permite verificar que el tipo sea "Bearer" y obtener el token real para su posterior verificación.
  const [type, token] = authHeader.split(' ');

  if(type !== 'Bearer' || !token){
    return next(createError('Invalid auth format', 401));
  }
  // try catch para verificar si el token es válido o no
  try {
    const decodeUser = jwt.verify(token, env.jwtSecret);

    req.user = decodeUser; // guardamos el usuario decodificado en la propiedad user del objeto req para que pueda ser utilizado en los siguientes middlewares o controladores.

    next();
  } catch (error) {
    return next(createError('Invalid or expired token', 401));
  }
}

export function authorizeAdmin(req, res, next){

  if(!req.user){
    return next(createError('User not authenticated', 401));
  }

  if(req.user.role !== 'admin'){
    return next(createError('Forbidden', 403));
  }

  next();
}