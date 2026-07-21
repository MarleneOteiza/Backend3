import request from 'supertest';
import mongoose from 'mongoose';

import app from '../src/app.js';
import { PetModel } from '../src/models/pet.model.js';
import { env } from '../src/config/env.js';

beforeAll(async () => {
  await mongoose.connect(env.mongoUriTest);
});

beforeEach(async () => {
  await PetModel.deleteMany({});

  await PetModel.insertMany([
    {
      name: 'Max',
      species: 'Dog',
      breed: 'Labrador',
      age: 3,
      status: 'available',
    },
    {
      name: 'Luna',
      species: 'Cat',
      breed: 'Persian',
      age: 2,
      status: 'available',
    },
  ]);
});

afterAll(async () => {
  await PetModel.deleteMany({});
  await mongoose.connection.close();
});

describe('GET / -> listar todas las mascotas', () => {
  test('Deberia devolver status 200 y un array de mascotas', async () => {
    const response = await request(app).get('/api/adoptions');

    expect(response.statusCode).toBe(200);
    expect(response.body.status).toBe('success');
    expect(Array.isArray(response.body.payload)).toBe(true);
    expect(response.body.payload.length).toBe(2);
  });
});

describe('GET /:pid -> encontrar una mascota por su id', () => {
  test('Deberia devolver una mascota existente', async () => {
    const pet = await PetModel.findOne({ name: 'Max' }).lean();

    const response = await request(app).get(`/api/adoptions/${pet._id}`);

    expect(response.statusCode).toBe(200);
    expect(response.body.status).toBe('success');
    expect(response.body.payload).toBeDefined();
    expect(response.body.payload._id).toBe(pet._id.toString());
    expect(response.body.payload.name).toBe('Max');
  });

  test('Deberia devolver un error 404 si la mascota no existe', async () => {
    const fakeId = new mongoose.Types.ObjectId();

    const response = await request(app).get(`/api/adoptions/${fakeId}`);

    expect(response.statusCode).toBe(404);
    expect(response.body.status).toBe('error');
  });
});

describe('POST / -> crear una mascota', () => {
  test('Deberia crear una mascota correctamente', async () => {
    const newPet = {
      name: 'Rocky',
      species: 'Dog',
      breed: 'German Shepherd',
      age: 4,
    };

    const response = await request(app)
      .post('/api/adoptions')
      .send(newPet);

    expect(response.statusCode).toBe(201);
    expect(response.body.status).toBe('success');
    expect(response.body.payload.name).toBe('Rocky');
    expect(response.body.payload.species).toBe('Dog');
    expect(response.body.payload.status).toBe('available');
  });

  test('Sin name deberia devolver 400', async () => {
    const newPet = {
      species: 'Dog',
      breed: 'Beagle',
      age: 1,
    };

    const response = await request(app)
      .post('/api/adoptions')
      .send(newPet);

    expect(response.statusCode).toBe(400);
    expect(response.body.status).toBe('error');
  });

  test('Sin species deberia devolver 400', async () => {
    const newPet = {
      name: 'Toby',
      breed: 'Beagle',
      age: 1,
    };

    const response = await request(app)
      .post('/api/adoptions')
      .send(newPet);

    expect(response.statusCode).toBe(400);
    expect(response.body.status).toBe('error');
  });
});

describe('PUT /:pid -> editar una mascota', () => {
  test('Deberia actualizar una mascota existente', async () => {
    const pet = await PetModel.findOne({ name: 'Max' }).lean();

    const updatedPet = {
      name: 'Max actualizado',
      species: 'Dog',
      breed: 'Labrador Retriever',
      age: 5,
    };

    const response = await request(app)
      .put(`/api/adoptions/${pet._id}`)
      .send(updatedPet);

    expect(response.statusCode).toBe(200);
    expect(response.body.status).toBe('success');
    expect(response.body.payload.name).toBe('Max actualizado');
    expect(response.body.payload.age).toBe(5);
  });

  test('Deberia devolver 404 si la mascota no existe', async () => {
    const fakeId = new mongoose.Types.ObjectId();

    const response = await request(app)
      .put(`/api/adoptions/${fakeId}`)
      .send({ name: 'Test', species: 'Dog' });

    expect(response.statusCode).toBe(404);
    expect(response.body.status).toBe('error');
  });
});

describe('DELETE /:pid -> eliminar una mascota', () => {
  test('Deberia eliminar una mascota existente', async () => {
    const pet = await PetModel.findOne({ name: 'Max' }).lean();

    const response = await request(app)
      .delete(`/api/adoptions/${pet._id}`);

    expect(response.statusCode).toBe(200);
    expect(response.body.status).toBe('success');
  });

  test('Deberia devolver 404 si la mascota no existe', async () => {
    const fakeId = new mongoose.Types.ObjectId();

    const response = await request(app)
      .delete(`/api/adoptions/${fakeId}`);

    expect(response.statusCode).toBe(404);
    expect(response.body.status).toBe('error');
  });
});

describe('PUT /:pid/adopt -> adoptar una mascota', () => {
  test('Deberia adoptar una mascota disponible', async () => {
    const pet = await PetModel.findOne({ name: 'Max' }).lean();

    const response = await request(app)
      .put(`/api/adoptions/${pet._id}/adopt`);

    expect(response.statusCode).toBe(200);
    expect(response.body.status).toBe('success');
    expect(response.body.payload.status).toBe('adopted');
  });

  test('Deberia devolver 400 si la mascota ya esta adoptada', async () => {
    const pet = await PetModel.findOne({ name: 'Luna' }).lean();
    await PetModel.findByIdAndUpdate(pet._id, { status: 'adopted' });

    const response = await request(app)
      .put(`/api/adoptions/${pet._id}/adopt`);

    expect(response.statusCode).toBe(400);
    expect(response.body.status).toBe('error');
    expect(response.body.message).toMatch(/already adopted/i);
  });

  test('Deberia devolver 404 si la mascota no existe', async () => {
    const fakeId = new mongoose.Types.ObjectId();

    const response = await request(app)
      .put(`/api/adoptions/${fakeId}/adopt`);

    expect(response.statusCode).toBe(404);
    expect(response.body.status).toBe('error');
  });
});
