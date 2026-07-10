//el cache sirve para mejorar el rendimiento, pero no es recomendable para endpoints que pueden cambiar con frecuencia, como los de carrito de compras, ya que podrían mostrar información desactualizada
// Solo se cachea el Get /api/products/:pid, el resto de los endpoints no se cachean


export function cacheControl(req, res, next){
  if( req.method === 'GET' && req.path.startsWith('/api/products')){
    //permitimos guardar en cache por un maximo de 60 segundos
    res.set('Cache-Control', 'public, max-age=60');

    return next();
  }

  //POST, PUT, DELETE...
  //ordenamos que no guarde nada en cache
  res.set('Cache-Control', 'no-store');
  next();
};