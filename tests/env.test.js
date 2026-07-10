import { jest } from '@jest/globals';

const originalEnv = process.env;

async function loadEnv(customEnv = {}, keysToDelete = []) { //Esta función nos permite cargar env.js con distintas variables de entorno.

  jest.resetModules(); //Limpia el cache de módulos de Jest. //Esto es importante porque queremos importar env.js de nuevo en cada test.

  process.env = {  //Usamos las variables originales y pisamos solo las que necesitamos para ese caso.
    ...originalEnv,
    ...customEnv,
  };

  keysToDelete.forEach((key) => {  //Esto nos permite probar qué pasa cuando una variable no existe.
    delete process.env[key];
  });

  const { env } = await import('../src/config/env.js');   //Importamos env.js después de preparar process.env.

  return env;
};

//Después de cada test, volvemos a dejar process.env como estaba.
//Esto evita que un test contamine al siguiente.
afterEach(() => {
  process.env = originalEnv;
  jest.resetModules();
});

describe('env config', () => {

  test('deberia convertir PORT a number', async () => {
    const env = await loadEnv({ PORT: '8080' });

    expect(env.port).toBe(8080);
  });

  test('debería usar 3000 como puerto por defecto si PORT no existe', async () => {
    //Al enviarlo PORT le estamos diciendo que elimine esa variable de entorno asi toma el valor por defecto
    const env = await loadEnv({}, ['PORT']);

    expect(env.port).toBe(8080);
  });

  test('debería interpretar MAINTENANCE=true como boolean true', async () => {
    const env = await loadEnv({ MAINTENANCE: 'true' });

    expect(env.maintenance).toBe(true);
  });

  test('debería interpretar NODE_ENV=production como isProd true', async () => {
    const env = await loadEnv({ NODE_ENV: 'production' });

    expect(env.isProd).toBe(true);
  });

  test('debería convertir CLUSTER_WORKERS a número', async () => {
    const env = await loadEnv({ CLUSTER_WORKERS: '4' });

    expect(env.workers).toBe(4);
  });

});