#!/usr/bin/env node
// Interfaz web de Biblioteca UP. Sin dependencias: usa node:http.
// Uso: npm run web   →   http://localhost:3000   (otro puerto: PUERTO=4000 npm run web)
//
// Es una capa delgada sobre src/biblioteca.js: si un bug está ahí, se ve en la página;
// cuando lo arreglas, también se arregla en la página.
import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { Biblioteca } from '../biblioteca.js';

const PAGINA = new URL('./index.html', import.meta.url);

function enviar(res, estado, datos) {
  res.writeHead(estado, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(datos));
}

export async function leerCuerpo(req) {
  let texto = '';
  for await (const parte of req) texto += parte;
  return texto ? JSON.parse(texto) : {};
}

/** Crea el servidor. Las pruebas le pasan una biblioteca con base en memoria. */
export function crearServidor(biblioteca = new Biblioteca()) {
  return createServer(async (req, res) => {
    const url = new URL(req.url, 'http://localhost');
    const ruta = url.pathname;
    try {
      if (req.method === 'GET' && ruta === '/') {
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        return res.end(readFileSync(PAGINA));
      }

      // Libros: todos, o los que tienen ?q= en el título
      if (req.method === 'GET' && ruta === '/api/libros') {
        const q = url.searchParams.get('q');
        return enviar(res, 200, q ? biblioteca.buscarPorTitulo(q) : biblioteca.listar());
      }

      // Un libro por ISBN
      const porIsbn = ruta.match(/^\/api\/libros\/([^/]+)$/);
      if (req.method === 'GET' && porIsbn) {
        return enviar(res, 200, biblioteca.obtener(decodeURIComponent(porIsbn[1])));
      }

      enviar(res, 404, { error: `No existe ${req.method} ${ruta}` });
    } catch (error) {
      enviar(res, 400, { error: error.message });
    }
  });
}

// Solo arranca si se ejecuta directamente (no al importarlo desde una prueba).
if (process.argv[1]?.endsWith('servidor.js')) {
  const puerto = Number(process.env.PUERTO ?? 3000);
  crearServidor().listen(puerto, () => {
    console.log(`Biblioteca UP en http://localhost:${puerto}  (Ctrl+C para detener)`);
  });
}
