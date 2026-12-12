# Guía de contribución

Gracias por aportar a PetCare. Esta guía resume cómo trabajamos en equipo para que cada cambio llegue a `main` limpio y revisado.

## 1. Preparar el entorno

Requisitos: [Bun](https://bun.sh/) (es lo que usa CI) o Node.js 20+ con npm.

```bash
git clone https://github.com/Jhoncito77/complete-app-prototype.git
cd complete-app-prototype
bun install        # o: npm install
bun run dev        # servidor local
```

Cuentas de demostración (login → "Acceso rápido"): `ana@petcare.demo` (propietario) y `huellitas@petcare.demo` (proveedor), contraseña `demo1234`.

## 2. Flujo de trabajo

1. Crea o toma un **issue** que describa el cambio (usa las plantillas de bug o de funcionalidad).
2. Crea una rama desde `main` actualizado:

   ```bash
   git checkout main && git pull
   git checkout -b feature/nombre-corto
   ```

   | Prefijo    | Uso                             |
   | ---------- | ------------------------------- |
   | `feature/` | Funcionalidad o sección nueva   |
   | `fix/`     | Corrección de errores           |
   | `docs/`    | Solo documentación              |
   | `test/`    | Solo pruebas                    |
   | `chore/`   | Configuración, dependencias, CI |

3. Haz commits pequeños y descriptivos (ver sección 3).
4. Antes de subir, ejecuta las verificaciones locales (sección 5).
5. Sube la rama y abre un **Pull Request hacia `main`**. Completa la plantilla y enlaza el issue (`Closes #12`).
6. Espera a que CI pase y a la revisión de al menos un compañero antes de hacer merge.

> **Importante:** el proyecto está conectado a [Lovable](https://lovable.dev). No hagas `git push --force` ni reescribas commits que ya estén en el remoto (rebase, amend, squash sobre historia publicada): se perdería el historial del proyecto en Lovable. `main` siempre debe quedar funcionando, porque lo que se sube ahí se sincroniza con el editor.

## 3. Mensajes de commit

Usamos un formato inspirado en [Conventional Commits](https://www.conventionalcommits.org/es/), en español:

```
tipo: descripción corta en imperativo

Detalle opcional de qué cambia y por qué.
```

Tipos: `feat`, `fix`, `docs`, `test`, `refactor`, `style`, `chore`.

Ejemplos:

- `feat: añadir calificaciones a solicitudes finalizadas`
- `fix: corregir contraste del badge en modo oscuro`
- `docs: actualizar diagrama del modelo de datos`

## 4. Reglas del proyecto

Estas reglas vienen de [`AGENTS.md`](./AGENTS.md) y aplican a todo cambio:

- **Datos solo en el store.** Todo vive en `src/lib/petcare/store.ts` (con datos iniciales en `seed.ts`). Las pantallas no guardan datos propios en `localStorage`; añade acciones al store.
- **Transiciones de estado solo en `canTransition`** (`pendiente → aceptada | rechazada`, `aceptada → finalizada`). Si cambias la regla, actualiza `src/test/petcare-rules.test.ts`.
- **Reseñas solo con `canReview`**: el dueño de la solicitud, cuando está `finalizada`, una vez por solicitud.
- **Si cambias la forma de `PetCareState`**, sube `SEED_VERSION` y agrega el paso en `migrateState` para no borrar los datos guardados de los usuarios.
- **Rutas por rol** (`/propietario/*`, `/proveedor/*`, `/solicitar/*`) protegidas con `RequireRole` o el layout del proveedor.
- **Estados siempre con `StatusBadge`** (color + icono + texto), nunca solo color.
- **Colores solo con tokens semánticos** (`bg-card`, `text-muted-foreground`, `bg-success-soft`…). Nada de `bg-white` ni valores hex en componentes. Ver [`docs/TEMAS.md`](./docs/TEMAS.md).
- **Diagramas al día.** Si cambias rutas, el modelo de datos o los flujos, actualiza el Mermaid correspondiente en [`docs/`](./docs/README.md) en el mismo PR.
- **No edites a mano** lo que gestiona Lovable: archivos generados (por ejemplo `src/routeTree.gen.ts`), migraciones, secretos.

Para orientarte en el código, revisa [`docs/ARQUITECTURA.md`](./docs/ARQUITECTURA.md) y [`src/routes/README.md`](./src/routes/README.md).

## 5. Verificaciones antes del PR

```bash
bunx tsc --noEmit   # typecheck (bloquea en CI)
bun run test        # pruebas con Vitest (bloquea en CI)
bun run build       # build de producción (bloquea en CI)
bun run lint        # lint + formato Prettier (bloquea en CI)
```

Si el lint falla por formato, ejecuta `bun run format` (o `npm run format`) y haz commit del resultado.

Si agregas lógica nueva en el store o reglas de negocio, añade pruebas en `src/test/`. Revisa también la pantalla en **modo claro y oscuro** y en **ancho de móvil**.

Los detalles de los workflows están en [`docs/CI-CD.md`](./docs/CI-CD.md).

## 6. Revisión de código

Quien revisa comprueba:

- Que el cambio hace lo que dice el issue y CI está en verde.
- Que se respetan las reglas de la sección 4.
- Que la UI funciona en claro/oscuro, en móvil y con teclado.
- Que la documentación y los diagramas quedaron actualizados.

Comenta con respeto y propón alternativas concretas. Quien abrió el PR resuelve los comentarios con commits nuevos (sin reescribir historia).
