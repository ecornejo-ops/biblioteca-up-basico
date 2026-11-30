# Biblioteca UP — nivel básico

Gestor de libros y préstamos en Node.js. Es el proyecto del **taller básico Claude Code + Git** de UP Phygital Lab.

Los datos se guardan en una base SQLite (`datos/biblioteca.db`) que se crea sola la primera vez. **No necesitas saber SQL**: todo lo de la base de datos vive en `src/datos/` y en el taller no se modifica.

## Requisitos

- Node.js 22.13 o superior (`node --version`) — trae SQLite incluido
- Git (`git --version`) y GitHub CLI (`gh --version`)
- No hace falta `npm install`: no hay dependencias

## Tu propio repositorio

Recibes este proyecto como archivo `.bundle` y lo subes a **tu** cuenta de GitHub (una sola vez, antes del taller):

```bash
git clone biblioteca-up-basico.bundle biblioteca-up
cd biblioteca-up
git remote remove origin
gh repo create biblioteca-up-basico --public --source=. --remote=origin --push
bash scripts/crear-issues.sh      # publica los issues del taller en tu repositorio
```

## Cómo usarlo

```bash
npm start                      # lista el catálogo
npm run cli -- buscar Pedro    # busca por título
npm test                       # corre las pruebas (usan una base temporal en memoria)
```

Para empezar con la base de datos limpia, borra `datos/biblioteca.db`.

## Estructura

```
src/
  biblioteca.js       # la lógica: buscar, prestar, devolver, multas
  cli.js              # la línea de comandos
  catalogo.js         # los libros iniciales
  datos/              # SQLite: conexión y consultas (no se modifica en el taller)
test/
  biblioteca.test.js  # pruebas
scripts/
  crear-issues.sh     # publica los issues del taller en tu repositorio de GitHub
```

## Las etiquetas de referencia

En el taller construirás la configuración de Claude Code (`CLAUDE.md` y la carpeta `.claude/`) paso a paso. El repositorio trae etiquetas con la versión de referencia de cada módulo: `ref-m1`, `ref-m3`, `ref-m4` y `ref-m5`. Sirven para comparar lo tuyo y, si te atoras, para traer una pieza terminada:

```bash
git tag                                        # lista las etiquetas
git show ref-m1:CLAUDE.md                      # ver un archivo de la referencia
git diff ref-m4 -- .claude/settings.json       # comparar tu archivo con la referencia
git checkout ref-m4 -- .claude/settings.json   # traer el archivo de la referencia
```
