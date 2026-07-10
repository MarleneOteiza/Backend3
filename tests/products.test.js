import request from 'supertest';
import mongoose from 'mongoose';
import jwt from 'jsonwebtoken';

import app from '../src/app.js'; // Importa la aplicación Express para poder realizar pruebas de integración en los endpoints definidos en app.js
import { ProductModel } from '../src/models/product.model.js';
import { env } from '../src/config/env.js';

beforeAll(async () => {
  await mongoose.connect(env.mongoUriTest); // Conecta a la base de datos de prueba antes de ejecutar cualquier prueba, asegurando que las operaciones de la base de datos se realicen en un entorno controlado y aislado.
});

beforeEach(async () => { // Antes de ejecutar cada prueba, se eliminan todos los productos existentes en la base de datos de prueba y se insertan dos productos de ejemplo para garantizar que cada prueba comience con un estado limpio y predecible.
  await ProductModel.deleteMany({});

  await ProductModel.insertMany([ // insertamos dos productos de prueba en la base de datos para que las pruebas puedan interactuar con datos consistentes y conocidos.
    {
      title: 'Mouse gamer',
      price: 100,
      stock: 10,
    },
    {
      title: 'Teclado mecanico',
      price: 150,
      stock: 20,
    },
  ]);
});

afterAll(async () => {
  await ProductModel.deleteMany({});
  await mongoose.connection.close(); // Después de ejecutar todas las pruebas, se eliminan todos los productos de la base de datos de prueba y se cierra la conexión a la base de datos para liberar recursos y evitar posibles fugas de memoria o conexiones abiertas.
});

function createToken(role) { 
  return jwt.sign(
    {
      id: 'test-user-id',
      email: `${role}@test.com`,
      role,
    },
    env.jwtSecret,
    {
      expiresIn: env.jwtExpiresIn
    }
  )
}


  describe('GET / -> listar todos los productos', () => {
    test('Deberia devolver status 200 y un array de productos', async () => {
      const response = await request(app).get('/api/products');

      expect(response.statusCode).toBe(200);
      expect(response.body.status).toBe('success');
      expect(Array.isArray(response.body.payload)).toBe(true);
      expect(response.body.payload.length).toBe(2);
    });
  })

  describe('GET /:pid -> encontrar un producto por su id', () => {
    test('Deberia devolver un producto existente', async () => {
      const product = await ProductModel.findOne({ title: 'Mouse gamer' }).lean(); // Se utiliza lean() para obtener un objeto JavaScript simple en lugar de un documento Mongoose, lo que mejora el rendimiento y facilita la comparación de datos en las pruebas.

      const response = await request(app).get(`/api/products/${product._id}`); // Se realiza una solicitud GET al endpoint de productos utilizando el ID del producto encontrado en la base de datos de prueba.

      expect(response.statusCode).toBe(200);
      expect(response.body.status).toBe('success');
      expect(response.body.payload).toBeDefined();
      expect(response.body.payload._id).toBe(product._id.toString());
      expect(response.body.payload.title).toBe('Mouse gamer');
    });

    test('Deberia devolver un error 404', async () => {
      const fakeId = new mongoose.Types.ObjectId(); // Se genera un ID de objeto de MongoDB falso que no corresponde a ningún producto existente en la base de datos de prueba, lo que permite probar cómo el endpoint maneja solicitudes para productos inexistentes.

      const response = await request(app).get(`/api/products/${fakeId}`);

      expect(response.statusCode).toBe(404);
      expect(response.body.status).toBe('error');
    });
  });


  describe('POST / -> crear un producto', () => {
    test('Deberia crear un producto correctamente', async () => {
      const adminToken = createToken('admin');

      const newProduct = { // objeto del nuevo producto que queremos insertar en la base de datos simulada
        title: 'Monitor 24 pulgadas',
        price: 99.99,
        stock: 10
      };

      const response = await request(app)
        .post('/api/products')
        .set('Authorization', `Bearer ${adminToken}`)
        .send(newProduct)

      expect(response.statusCode).toBe(201);
      expect(response.body.status).toBe('success');
      expect(response.body.payload.title).toBe('Monitor 24 pulgadas');
    });

    test('Sin token deberia devolver 401', async () => {
      const newProduct = {
        title: 'Monitor 24 pulgadas',
        price: 300,
        stock: 5,
      };

      const response = await request(app)
        .post('/api/products')
        .send(newProduct)

      expect(response.statusCode).toBe(401);
      expect(response.body.status).toBe('error');
    });

    test('Con token user deberia devolver 403', async () => {
      const userToken = createToken('user');

      const newProduct = {
        title: 'Monitor 24 pulgadas',
        price: 300,
        stock: 5,
      };

      const response = await request(app)
        .post('/api/products')
        .set('Authorization', `Bearer ${userToken}`)
        .send(newProduct)

      expect(response.statusCode).toBe(403);
      expect(response.body.status).toBe('error');
    });
  })


  describe('PUT /:pid -> editar un producto', () => {
    test('Deberia actualizar un producto existente', async () => {
      const adminToken = createToken('admin');
      const product = await ProductModel.findOne({ title: 'Mouse gamer' }).lean();
  
      const updatedProduct = {
        title: 'Mouse actualizado',
        price: 200,
        stock: 15,
      };
  
      const response = await request(app)
        .put(`/api/products/${product._id}`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send(updatedProduct);
  
      expect(response.statusCode).toBe(200);
      expect(response.body.status).toBe('success');
      expect(response.body.payload.title).toBe('Mouse actualizado');
      expect(response.body.payload.price).toBe(200);
    });
  });

  describe('DELETE /:pid -> eliminar un product', () => {
    test('Deberia eliminar un producto existente', async () => {
      const adminToken = createToken('admin');
      const product = await ProductModel.findOne({ title: 'Mouse gamer' }).lean();
  
      const response = await request(app)
        .delete(`/api/products/${product._id}`)
        .set('Authorization', `Bearer ${adminToken}`)
  
      expect(response.statusCode).toBe(200);
      expect(response.body.status).toBe('success');
    });
});