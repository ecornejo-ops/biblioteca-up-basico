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
gh label create "bug" --color D73A4A --description "Algo no funciona" "${REPO[@]}" --force
gh label create "funcion" --color 0E8A16 --description "Función nueva" "${REPO[@]}" --force
gh issue create "${REPO[@]}" --label "bug" --title "La búsqueda por título distingue mayúsculas" --body-file - <<'EOF'
En la página, buscar «Pedro» encuentra *Pedro Páramo*, pero buscar «pedro» no encuentra nada. La búsqueda debería ignorar mayúsculas y minúsculas.

**Listo cuando:** `buscarPorTitulo('pedro')` devuelve el libro, hay una prueba que lo comprueba y en la página «pedro» lo encuentra.
EOF
gh issue create "${REPO[@]}" --label "bug" --title "El error de libro no encontrado no dice cuál" --body-file - <<'EOF'
En la página, «Buscar por ISBN» con `123` responde «Libro no encontrado», sin decir qué ISBN se buscó.

**Listo cuando:** el mensaje es «Libro no encontrado: 123», hay una prueba que lo comprueba y así se ve en la página.
EOF
gh issue create "${REPO[@]}" --label "funcion" --title "Buscar libros por autor" --body-file - <<'EOF'
Agregar a la página un campo «Buscar por autor». Debe ignorar mayúsculas: «borges» encuentra *Ficciones*.

**Listo cuando:** existe `buscarPorAutor(texto)` en `Biblioteca`, la ruta `GET /api/libros?autor=<texto>`, el campo en la página y una prueba.
EOF
gh issue create "${REPO[@]}" --label "bug" --title "La multa por atraso sale altísima" --body-file - <<'EOF'
Se ve en cuanto la página puede devolver libros (#6): devolver un libro 3 días después del préstamo cobra $325. Con 7 días permitidos y $5 por día de atraso, 3 días deberían costar $0 y 10 días, $15.

**Listo cuando:** la multa es correcta, hay pruebas para 3 días ($0) y 10 días ($15) y en la página «Devolver tras 3 días» no cobra multa.
EOF
gh issue create "${REPO[@]}" --label "bug" --title "Se puede prestar un libro que ya está prestado" --body-file - <<'EOF'
Se ve en cuanto la página puede prestar libros (#6): un libro prestado se puede volver a prestar.

**Listo cuando:** prestar un libro prestado lanza un error claro con el ISBN, hay una prueba y en la página el segundo «Prestar» muestra ese error.
EOF
gh issue create "${REPO[@]}" --label "funcion" --title "Prestar y devolver libros desde la página" --body-file - <<'EOF'
Agregar a cada libro del catálogo un botón **Prestar**, que use el correo escrito en un campo «Usuario», y, si el libro está prestado, un botón **Devolver** con un campo «días después del préstamo» para simular devoluciones atrasadas. Al devolver, la página muestra la multa. Los errores se muestran en rojo.

Rutas: `POST /api/prestamos` con `{ isbn, usuario }` y `POST /api/devoluciones` con `{ isbn, dias }`.

**Listo cuando:** se puede prestar y devolver desde la página, la devolución muestra la multa y hay una prueba de las dos rutas.
EOF
gh issue create "${REPO[@]}" --label "funcion" --title "Ver los préstamos de un usuario" --body-file - <<'EOF'
Agregar a la página un panel «Préstamos de un usuario»: escribes un correo y ves sus préstamos activos con título y fecha. El repositorio ya tiene `prestamosActivosDe(usuario)`.

**Listo cuando:** existe `prestamosDe(usuario)` en `Biblioteca`, la ruta `GET /api/usuarios/<correo>/prestamos`, el panel en la página y una prueba.
EOF
echo 'Listo: 7 issues creados (#1 a #7).'
