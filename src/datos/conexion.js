// Capa de datos de Biblioteca UP (nivel básico).
// No necesitas modificar esta carpeta durante el taller: aquí vive SQLite
// para que el resto del código trabaje con funciones normales de JavaScript.
import { DatabaseSync } from 'node:sqlite';
import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { catalogo } from '../catalogo.js';

export const RUTA_POR_DEFECTO = process.env.BIBLIOTECA_DB ?? 'datos/biblioteca.db';

const ESQUEMA = `
  CREATE TABLE IF NOT EXISTS libros (
    isbn     TEXT PRIMARY KEY,
    titulo   TEXT NOT NULL,
    autor    TEXT NOT NULL,
    prestado INTEGER NOT NULL DEFAULT 0
  );
  CREATE TABLE IF NOT EXISTS prestamos (
    id       INTEGER PRIMARY KEY AUTOINCREMENT,
    isbn     TEXT NOT NULL REFERENCES libros(isbn),
    usuario  TEXT NOT NULL,
    fecha    TEXT NOT NULL,
    devuelto INTEGER NOT NULL DEFAULT 0
  );
`;

/**
 * Abre (o crea) la base de datos. Usa ':memory:' para una base temporal,
 * como hacen las pruebas. Si la tabla de libros está vacía, carga el catálogo.
 */
export function abrirBaseDeDatos(ruta = RUTA_POR_DEFECTO) {
  if (ruta !== ':memory:') {
    mkdirSync(dirname(ruta), { recursive: true });
  }
  const db = new DatabaseSync(ruta);
  db.exec('PRAGMA foreign_keys = ON;');
  db.exec(ESQUEMA);
  const { total } = db.prepare('SELECT COUNT(*) AS total FROM libros').get();
  if (total === 0) {
    const insertar = db.prepare('INSERT INTO libros (isbn, titulo, autor) VALUES (?, ?, ?)');
    for (const libro of catalogo) {
      insertar.run(libro.isbn, libro.titulo, libro.autor);
    }
  }
  return db;
}
