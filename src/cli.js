#!/usr/bin/env node
// Uso (o con npm run cli -- <comando>):
//   node src/cli.js listar
//   node src/cli.js buscar <texto>
import { Biblioteca } from './biblioteca.js';

const biblioteca = new Biblioteca();
const [comando, ...args] = process.argv.slice(2);

function imprimir(libros) {
  if (libros.length === 0) {
    console.log('Sin resultados.');
    return;
  }
  for (const libro of libros) {
    const estado = libro.prestado ? 'prestado' : 'disponible';
    console.log(`${libro.isbn}  ${libro.titulo} — ${libro.autor} (${estado})`);
  }
}

switch (comando) {
  case 'listar':
    imprimir(biblioteca.listar());
    break;
  case 'buscar':
    imprimir(biblioteca.buscarPorTitulo(args.join(' ')));
    break;
  default:
    console.log('Comandos: listar | buscar <texto>');
}
