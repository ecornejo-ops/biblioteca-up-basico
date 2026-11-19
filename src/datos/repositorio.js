// Funciones para leer y guardar datos. Traducen entre SQLite y objetos de JavaScript.
// No necesitas modificar este archivo durante el taller.

const aLibro = (fila) => ({
  isbn: fila.isbn,
  titulo: fila.titulo,
  autor: fila.autor,
  prestado: fila.prestado === 1,
});

const aPrestamo = (fila) => ({
  id: fila.id,
  isbn: fila.isbn,
  usuario: fila.usuario,
  fecha: new Date(fila.fecha),
  devuelto: fila.devuelto === 1,
});

export function crearRepositorio(db) {
  return {
    listarLibros() {
      return db.prepare('SELECT * FROM libros ORDER BY titulo').all().map(aLibro);
    },
    buscarLibro(isbn) {
      const fila = db.prepare('SELECT * FROM libros WHERE isbn = ?').get(isbn);
      return fila ? aLibro(fila) : undefined;
    },
    marcarPrestado(isbn, prestado) {
      db.prepare('UPDATE libros SET prestado = ? WHERE isbn = ?').run(prestado ? 1 : 0, isbn);
    },
    crearPrestamo({ isbn, usuario, fecha }) {
      const { lastInsertRowid } = db
        .prepare('INSERT INTO prestamos (isbn, usuario, fecha) VALUES (?, ?, ?)')
        .run(isbn, usuario, fecha.toISOString());
      return { id: Number(lastInsertRowid), isbn, usuario, fecha, devuelto: false };
    },
    prestamoActivo(isbn) {
      const fila = db
        .prepare('SELECT * FROM prestamos WHERE isbn = ? AND devuelto = 0 ORDER BY id LIMIT 1')
        .get(isbn);
      return fila ? aPrestamo(fila) : undefined;
    },
    cerrarPrestamo(id) {
      db.prepare('UPDATE prestamos SET devuelto = 1 WHERE id = ?').run(id);
    },
    prestamosActivosDe(usuario) {
      return db
        .prepare('SELECT * FROM prestamos WHERE usuario = ? AND devuelto = 0 ORDER BY fecha')
        .all(usuario)
        .map(aPrestamo);
    },
  };
}
