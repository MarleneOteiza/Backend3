# 96770-api - Backend 3 Ecommerce API

API REST de Ecommerce construida con Node.js, Express y MongoDB (Mongoose).

## Estructura del proyecto

```
96770-api/
├── Dockerfile
├── package.json
├── src/
│   ├── app.js                      # Definición de la aplicación Express
│   ├── server.js                   # Punto de entrada - inicia el servidor
│   ├── config/
│   │   ├── db.js                   # Conexión a MongoDB
│   │   └── env.js                  # Variables de entorno
│   ├── controllers/
│   │   ├── auth.controller.js      # Lógica de autenticación (login)
│   │   ├── carts.controller.js     # Lógica de carritos
│   │   ├── health.controller.js    # Health check
│   │   ├── products.controller.js  # CRUD de productos
│   │   └── pets.controller.js      # CRUD de mascotas (adopción)
│   ├── models/
│   │   ├── product.model.js        # Modelo de producto (Mongoose)
│   │   ├── user.model.js           # Modelo de usuario (Mongoose)
│   │   └── pet.model.js            # Modelo de mascota (Mongoose)
│   ├── repositories/
│   │   ├── products.repository.js  # Acceso a datos de productos
│   │   ├── users.repository.js     # Acceso a datos de usuarios
│   │   └── pets.repository.js      # Acceso a datos de mascotas
│   ├── routes/
│   │   ├── auth.router.js          # Rutas de autenticación
│   │   ├── products.router.js      # Rutas de productos
│   │   ├── adoption.router.js      # Rutas de adopción de mascotas
│   │   ├── health.router.js        # Rutas de salud
│   │   ├── metrics.router.js       # Métricas Prometheus
│   │   └── debug.router.js         # Debug endpoints
│   ├── middlewares/
│   │   ├── auth.middleware.js      # JWT auth + role verification
│   │   ├── errorHandler.js         # Manejo centralizado de errores
│   │   ├── cacheControl.js         # Headers de caché
│   │   ├── requestId.js            # ID único por request
│   │   └── requestLogger.js        # Logger de requests HTTP
│   └── utils/
│       ├── apiResponse.js          # Formato de respuesta exitosa/error
│       ├── createError.js          # Crear errores personalizados
│       ├── logger.js               # Logger Pino
│       └── metrics.js              # Métricas Prometheus
└── tests/
    ├── adoption.test.js            # Tests de endpoints de adopción
    ├── products.test.js            # Tests de endpoints de productos
    ├── docs.test.js                # Tests de Swagger docs
    ├── env.test.js                 # Tests de configuración
    ├── smoke.test.js               # Test básico de Jest
    ├── apiResponse.test.js         # Tests de utilidad de respuestas
    ├── requestId.test.js           # Tests de middleware requestId
    └── requestLogger.test.js       # Tests de middleware requestLogger
```

## Endpoints

### Adoption (Mascotas)

| Método   | Path                    | Descripción            |
|----------|-------------------------|------------------------|
| `GET`    | `/api/adoptions`        | Listar todas las mascotas |
| `GET`    | `/api/adoptions/:pid`   | Obtener mascota por ID |
| `POST`   | `/api/adoptions`        | Crear nueva mascota    |
| `PUT`    | `/api/adoptions/:pid`   | Actualizar mascota     |
| `DELETE` | `/api/adoptions/:pid`   | Eliminar mascota       |
| `PUT`    | `/api/adoptions/:pid/adopt` | Adoptar mascota    |

### Products

| Método   | Path                    | Descripción            | Auth     |
|----------|-------------------------|------------------------|----------|
| `GET`    | `/api/products`         | Listar productos       | No       |
| `GET`    | `/api/products/:pid`    | Obtener producto       | No       |
| `POST`   | `/api/products`         | Crear producto         | Admin    |
| `PUT`    | `/api/products/:pid`    | Actualizar producto    | Admin    |
| `DELETE` | `/api/products/:pid`    | Eliminar producto      | Admin    |

### Auth

| Método | Path              | Descripción |
|--------|-------------------|-------------|
| `POST` | `/api/auth/login` | Login       |

### Health / Debug / Metrics

| Método | Path                  | Descripción     |
|--------|-----------------------|-----------------|
| `GET`  | `/api/health`         | Health check    |
| `GET`  | `/api/metrics`        | Métricas Prometheus |
| `GET`  | `/api/debug/process`  | Info del proceso |
| `GET`  | `/api/debug/cpu`      | Simular carga CPU |

## Instalación y ejecución

### Prerrequisitos

- Node.js >= 18
- MongoDB (local o Atlas)

### Pasos

```bash
# Clonar el repositorio
git clone <URL_DEL_REPOSITORIO>
cd 96770-api

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env
# Editar .env con tus valores de MongoDB y JWT_SECRET

# Ejecutar el servidor
npm run dev
```

El servidor iniciarán en `http://localhost:3000`.

## Tests

### Ejecutar todos los tests

```bash
npm test
```

### Ejecutar tests con coverage

```bash
npm run test:coverage
```

### Tests de adopción

```bash
npx jest tests/adoption.test.js
```

Los tests utilizan una base de datos de prueba separada (`backend3-test`) configurada en la variable de entorno `MONGO_URI_TEST`.

## Docker

### Construir la imagen

```bash
docker build -t ecommerce-api:latest .
```

### Ejecutar el contenedor

```bash
docker run -p 3000:3000 -e MONGO_URI=mongodb://host.docker.internal:27017/backend3 ecommerce-api:latest
```

### DockerHub

La imagen está publicada en:

**[URL de DockerHub placeholder]**

```bash
# Pull de la imagen
docker pull <usuario>/ecommerce-api:latest

# Ejecutar
docker run -p 3000:3000 <usuario>/ecommerce-api:latest
```

## Variables de entorno

| Variable         | Descripción                    | Default                     |
|------------------|--------------------------------|-----------------------------|
| `PORT`           | Puerto del servidor            | `3000`                      |
| `NODE_ENV`       | Entorno de ejecución           | `development`               |
| `MONGO_URI`      | URI de conexión a MongoDB      | `mongodb://localhost:27017/backend3` |
| `JWT_SECRET`     | Secreto para firmar tokens JWT | `supersecret`               |
| `JWT_EXPIRES_IN` | Tiempo de expiración del token | `1h`                        |
| `STORE_NAME`     | Nombre de la tienda            | `CoderShop`                 |
| `MAINTENANCE`    | Modo mantenimiento             | `false`                     |
| `ENABLE_DOCS`    | Habilitar Swagger docs         | `true`                      |
