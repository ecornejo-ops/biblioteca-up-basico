// Uso: npm run db:reiniciar → borra la base de desarrollo (datos/biblioteca.db).
// Se vuelve a crear sola, con el catálogo inicial, la próxima vez que abras la página o la CLI.
// Borra datos: debe correrlo una persona, a propósito.
import { rmSync } from 'node:fs';
import { RUTA_POR_DEFECTO } from '../src/datos/conexion.js';

try {
  for (const sufijo of ['', '-wal', '-shm', '-journal']) {
    rmSync(`${RUTA_POR_DEFECTO}${sufijo}`, { force: true });
  }
  console.log(`Base borrada: ${RUTA_POR_DEFECTO}. Se crea de nuevo al abrir la página (npm run web).`);
} catch (error) {
  if (error.code === 'EPERM' || error.code === 'EBUSY') {
    console.error('La base está abierta en otro programa: detén la página (Ctrl+C donde corre npm run web) y vuelve a intentar.');
    process.exit(1);
  }
  throw error;
}
