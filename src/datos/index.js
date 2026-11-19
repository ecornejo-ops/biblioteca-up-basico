import { abrirBaseDeDatos, RUTA_POR_DEFECTO } from './conexion.js';
import { crearRepositorio } from './repositorio.js';

/** Repositorio listo para usar. Con ':memory:' crea una base temporal (para pruebas). */
export function abrirRepositorio(ruta = RUTA_POR_DEFECTO) {
  return crearRepositorio(abrirBaseDeDatos(ruta));
}
