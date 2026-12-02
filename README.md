# Biblioteca UP — nivel básico

Gestor de libros y préstamos en Node.js, con una página web para usarlo. Es el proyecto del **taller básico Claude Code + Git** de UP Phygital Lab.

Los datos se guardan en una base SQLite (`datos/biblioteca.db`) que se crea sola la primera vez. **No necesitas saber SQL**: todo lo de la base de datos vive en `src/datos/` y en el taller no se modifica.

## Requisitos

- Node.js 22.13 o superior (`node --version`) — trae SQLite incluido
- Git (`git --version`) y GitHub CLI (`gh --version`)
- No hace falta `npm install`: no hay dependencias

## Tu propio repositorio

Recibes este proyecto como archivo `.bundle` y lo subes a **tu** cuenta de GitHub (una sola vez, antes del taller):

```bash
git clone biblioteca-up-basico.bundle biblioteca-up-basico
cd biblioteca-up-basico
git remote remove origin
gh repo create biblioteca-up-basico --public --source=. --remote=origin --push
bash scripts/crear-issues.sh      # publica los 7 issues del taller en tu repositorio
```

## Cómo usarlo

```bash
npm run web                    # abre la página en http://localhost:3000 (Ctrl+C la detiene)
npm test                       # corre las pruebas (usan una base temporal en memoria)
npm run db:reiniciar           # borra la base para empezar con datos limpios (con la página detenida)
```

Otro puerto: `PUERTO=4000 npm run web`. También hay una línea de comandos: `npm start` y `npm run cli -- buscar Pedro`.

## Cómo trabajamos en el taller

Directo en `main`, sin ramas:

1. Le pides el cambio a Claude en modo plan, lees el plan y lo apruebas.
2. Verificas: `npm test` en verde y recargas la página.
3. Guardas: commit con `Closes #N` en el mensaje y `git push`. GitHub cierra el issue solo.

## Estructura

```
src/
  biblioteca.js       # la lógica: buscar, prestar, devolver, multas
  web/servidor.js     # la API de la página (node:http, sin dependencias)
  web/index.html      # la página
  cli.js              # la línea de comandos
  catalogo.js         # los libros iniciales
  datos/              # SQLite: conexión y consultas (no se modifica en el taller)
test/
  biblioteca.test.js  # pruebas
scripts/
  crear-issues.sh     # publica los issues del taller en tu repositorio de GitHub
  reiniciar-bd.js     # borra la base de desarrollo
```

## Las etiquetas de referencia

En el taller construirás la configuración de Claude Code (`CLAUDE.md` y la carpeta `.claude/`). El repositorio trae tres etiquetas con la versión de referencia, para comparar lo tuyo o traer una pieza terminada:

| Etiqueta | Trae |
| --- | --- |
| `ref-claude-md` | `CLAUDE.md` |
| `ref-permisos` | Permisos (`.claude/settings.json`), hooks y skills |
| `ref-revisor` | El subagente revisor: la configuración completa |

```bash
git tag                                          # lista las etiquetas
git show ref-claude-md:CLAUDE.md                 # ver un archivo de la referencia
git diff ref-claude-md -- CLAUDE.md              # comparar tu archivo con la referencia
git checkout ref-permisos -- .claude CLAUDE.md   # traer archivos de la referencia
```
