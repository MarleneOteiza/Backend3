import cluster from 'cluster';
import os from 'os';
import { env } from '../config/env.js';
import { logger } from './logger.js';

// cluster para aprovechar mejor los recursos del servidor, creando múltiples procesos worker que pueden manejar solicitudes de manera concurrente. Esto es especialmente útil en aplicaciones Node.js, que por defecto se ejecutan en un solo hilo y pueden beneficiarse de la capacidad de múltiples núcleos de CPU para mejorar el rendimiento y la escalabilidad.

const cpuCount = os.cpus().length; // Me trae la cantidad de procesadores logicos de mi cpu, para saber cuantos workers puedo crear sin saturar el servidor. Si tengo 8 núcleos, puedo crear hasta 8 workers para aprovechar al máximo los recursos del servidor sin causar una sobrecarga que podría afectar el rendimiento. Sin embargo, en algunos casos, como aplicaciones con alta carga de trabajo o que realizan tareas intensivas en CPU, podría ser beneficioso crear un número de workers igual al número de núcleos menos uno (cpuCount - 1) para dejar un núcleo libre para otras tareas del sistema operativo y evitar la saturación completa del servidor.
const workersCount = Math.min(env.workers, cpuCount); // Acá defino la cantidad de workers por si el número que estoy pasando en las ENV es mayor a la cantidad de núcleos que tengo, para evitar saturar el servidor. Si tengo 8 núcleos y en las ENV tengo 10 workers, solo se crearán 8 workers para no saturar el servidor.

if(cluster.isPrimary){

  logger.info({ msg: 'Primary process started', primaryPid: process.pid, cpuCount, workersCount });

  //creamos los workers
  for(let i= 0; i < workersCount; i++){
    cluster.fork(); // CLuster fork crea un worker nuevo  
  };

}else{
  //si no es el proceso principal entonces el que entra aca es un workers
  //cada worker importa server.js y levanta nuestra api
  await import('../server.js');
}