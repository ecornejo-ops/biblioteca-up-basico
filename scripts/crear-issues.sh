#!/usr/bin/env bash
# Publica las etiquetas y los issues del taller en TU repositorio de GitHub.
# Uso, desde la carpeta del proyecto:  bash scripts/crear-issues.sh
# (opcional: bash scripts/crear-issues.sh <usuario>/<repositorio>)
set -euo pipefail
DESTINO="${1:-$(gh repo view --json nameWithOwner -q .nameWithOwner)}"
REPO=(-R "$DESTINO")
if [ "$(gh issue list "${REPO[@]}" --state all --limit 1 --json number -q length)" != "0" ]; then
  echo "El repositorio $DESTINO ya tiene issues; no se crearon de nuevo."
  exit 0
fi
echo "Creando etiquetas e issues en $DESTINO..."
gh label create "nivel:basico" --color 0E8A16 --description "Taller básico" "${REPO[@]}" --force
gh issue create "${REPO[@]}" --label "nivel:basico" --title "La búsqueda por título distingue mayúsculas" --body-file - <<'EOF'
`npm run cli -- buscar pedro` no encuentra "Pedro Páramo". La búsqueda debería ignorar mayúsculas y minúsculas.

**Listo cuando:** `buscarPorTitulo('pedro')` devuelve el libro y hay un test que lo comprueba.
EOF
gh issue create "${REPO[@]}" --label "nivel:basico" --title "El error de libro no encontrado no dice cuál" --body-file - <<'EOF'
`obtener('123')` lanza "Libro no encontrado" sin decir qué ISBN se buscó.

**Listo cuando:** el mensaje es "Libro no encontrado: 123" y hay un test que lo comprueba.
EOF
gh issue create "${REPO[@]}" --label "nivel:basico" --title "Buscar libros por autor" --body-file - <<'EOF'
Agregar `buscarPorAutor(texto)` en `src/biblioteca.js` y el comando `npm run cli -- autor <texto>`.

**Listo cuando:** existen el método, el comando y un test.
EOF
gh issue create "${REPO[@]}" --label "nivel:basico" --title "La multa por atraso sale altísima" --body-file - <<'EOF'
Un libro devuelto 3 días después genera multa y uno devuelto 10 días después cobra cientos de pesos. Con 7 días permitidos y $5 por día, 10 días deberían costar $15.

**Listo cuando:** la multa es correcta y hay tests para 3 días ($0) y 10 días ($15).
EOF
gh issue create "${REPO[@]}" --label "nivel:basico" --title "Se puede prestar un libro que ya está prestado" --body-file - <<'EOF'
`prestar()` no revisa si el libro ya está prestado.

**Listo cuando:** prestar un libro prestado lanza un error claro con el ISBN y hay un test.
EOF
gh issue create "${REPO[@]}" --label "nivel:basico" --title "Comandos prestar y devolver en la CLI" --body-file - <<'EOF'
Agregar `prestar <isbn> <usuario>` y `devolver <isbn>` a `src/cli.js`. Los errores se muestran como `Error: <mensaje>` (sin stack trace). Los préstamos se guardan solos en SQLite.

**Listo cuando:** se puede prestar en una ejecución y devolver en otra.
EOF
gh issue create "${REPO[@]}" --label "nivel:basico" --title "Comando para ver los préstamos de un usuario" --body-file - <<'EOF'
Agregar `prestamos <usuario>` a la CLI: lista los préstamos activos de esa persona con título y fecha. El repositorio ya tiene `prestamosActivosDe(usuario)`.

**Listo cuando:** existe `prestamosDe(usuario)` en `Biblioteca`, el comando y un test.
EOF
echo 'Listo: etiquetas e issues creados.'
