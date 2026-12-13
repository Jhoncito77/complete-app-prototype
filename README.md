# PETCARE



**Live app**: https://jhoncito77.github.io/complete-app-prototype/

## Resumen de la App

Aplicación web que centraliza servicios para mascotas, conectando de forma sencilla a dueños de mascotas con prestadores de servicios.

- **Proveedores**: pueden registrarse y publicar los servicios que prestan.
- **Propietarios**: pueden registrarse y solicitar los servicios publicados por los proveedores.

Es un **prototipo solo de front-end**: no hay backend. Los datos (usuarios, proveedores, servicios, solicitudes, notas de usabilidad) se guardan en `localStorage` a partir de datos de ejemplo, de modo que se puede recorrer el flujo completo propietario ↔ proveedor sin infraestructura.

Cuentas de demostración (pantalla de login → "Acceso rápido"): `ana@petcare.demo` (propietario) y `huellitas@petcare.demo` (proveedor), ambas con la contraseña `demo1234`.

## Capturas de la app

Capturas reales de la app en ejecución con los datos de ejemplo. Es una app **responsive**: el mismo código se adapta a escritorio y móvil, y respeta el tema claro u oscuro.

### Versión web (escritorio)

<table>
<tr><th>Tema claro</th><th>Tema oscuro</th></tr>
<tr><td><b>Inicio</b><br><img src="docs/images/desktop-light-01-inicio.webp" alt="Inicio en escritorio, tema claro"></td><td><b>Inicio</b><br><img src="docs/images/desktop-dark-01-inicio.webp" alt="Inicio en escritorio, tema oscuro"></td></tr>
<tr><td><b>Explorar servicios</b><br><img src="docs/images/desktop-light-02-explorar.webp" alt="Explorar servicios en escritorio, tema claro"></td><td><b>Explorar servicios</b><br><img src="docs/images/desktop-dark-02-explorar.webp" alt="Explorar servicios en escritorio, tema oscuro"></td></tr>
<tr><td><b>Explorar con filtros (4 estrellas o más)</b><br><img src="docs/images/desktop-light-02b-explorar-filtrado.webp" alt="Explorar con filtros (4 estrellas o más) en escritorio, tema claro"></td><td><b>Explorar con filtros (4 estrellas o más)</b><br><img src="docs/images/desktop-dark-02b-explorar-filtrado.webp" alt="Explorar con filtros (4 estrellas o más) en escritorio, tema oscuro"></td></tr>
<tr><td><b>Detalle del proveedor</b><br><img src="docs/images/desktop-light-03-proveedor.webp" alt="Detalle del proveedor en escritorio, tema claro"></td><td><b>Detalle del proveedor</b><br><img src="docs/images/desktop-dark-03-proveedor.webp" alt="Detalle del proveedor en escritorio, tema oscuro"></td></tr>
<tr><td><b>Reseñas de propietarios</b><br><img src="docs/images/desktop-light-03b-resenas.webp" alt="Reseñas de propietarios en escritorio, tema claro"></td><td><b>Reseñas de propietarios</b><br><img src="docs/images/desktop-dark-03b-resenas.webp" alt="Reseñas de propietarios en escritorio, tema oscuro"></td></tr>
<tr><td><b>Iniciar sesión</b><br><img src="docs/images/desktop-light-04-login.webp" alt="Iniciar sesión en escritorio, tema claro"></td><td><b>Iniciar sesión</b><br><img src="docs/images/desktop-dark-04-login.webp" alt="Iniciar sesión en escritorio, tema oscuro"></td></tr>
<tr><td><b>Solicitar servicio (propietario)</b><br><img src="docs/images/desktop-light-05-solicitar.webp" alt="Solicitar servicio (propietario) en escritorio, tema claro"></td><td><b>Solicitar servicio (propietario)</b><br><img src="docs/images/desktop-dark-05-solicitar.webp" alt="Solicitar servicio (propietario) en escritorio, tema oscuro"></td></tr>
<tr><td><b>Mis solicitudes (propietario)</b><br><img src="docs/images/desktop-light-06-mis-solicitudes.webp" alt="Mis solicitudes (propietario) en escritorio, tema claro"></td><td><b>Mis solicitudes (propietario)</b><br><img src="docs/images/desktop-dark-06-mis-solicitudes.webp" alt="Mis solicitudes (propietario) en escritorio, tema oscuro"></td></tr>
<tr><td><b>Perfil y mascotas (propietario)</b><br><img src="docs/images/desktop-light-10-perfil-propietario.webp" alt="Perfil y mascotas (propietario) en escritorio, tema claro"></td><td><b>Perfil y mascotas (propietario)</b><br><img src="docs/images/desktop-dark-10-perfil-propietario.webp" alt="Perfil y mascotas (propietario) en escritorio, tema oscuro"></td></tr>
<tr><td><b>Panel del proveedor</b><br><img src="docs/images/desktop-light-07-panel-proveedor.webp" alt="Panel del proveedor en escritorio, tema claro"></td><td><b>Panel del proveedor</b><br><img src="docs/images/desktop-dark-07-panel-proveedor.webp" alt="Panel del proveedor en escritorio, tema oscuro"></td></tr>
<tr><td><b>Solicitudes recibidas (proveedor)</b><br><img src="docs/images/desktop-light-08-solicitudes-proveedor.webp" alt="Solicitudes recibidas (proveedor) en escritorio, tema claro"></td><td><b>Solicitudes recibidas (proveedor)</b><br><img src="docs/images/desktop-dark-08-solicitudes-proveedor.webp" alt="Solicitudes recibidas (proveedor) en escritorio, tema oscuro"></td></tr>
<tr><td><b>Mis servicios (proveedor)</b><br><img src="docs/images/desktop-light-09-servicios.webp" alt="Mis servicios (proveedor) en escritorio, tema claro"></td><td><b>Mis servicios (proveedor)</b><br><img src="docs/images/desktop-dark-09-servicios.webp" alt="Mis servicios (proveedor) en escritorio, tema oscuro"></td></tr>
<tr><td><b>Perfil del proveedor</b><br><img src="docs/images/desktop-light-11-perfil-proveedor.webp" alt="Perfil del proveedor en escritorio, tema claro"></td><td><b>Perfil del proveedor</b><br><img src="docs/images/desktop-dark-11-perfil-proveedor.webp" alt="Perfil del proveedor en escritorio, tema oscuro"></td></tr>
<tr><td><b>Disponibilidad para solicitudes (proveedor)</b><br><img src="docs/images/desktop-light-12-disponibilidad.webp" alt="Disponibilidad para solicitudes (proveedor) en escritorio, tema claro"></td><td><b>Disponibilidad para solicitudes (proveedor)</b><br><img src="docs/images/desktop-dark-12-disponibilidad.webp" alt="Disponibilidad para solicitudes (proveedor) en escritorio, tema oscuro"></td></tr>
</table>

### Versión móvil (390 px de ancho)

**Tema claro**

<table>
<tr><td align="center"><b>Inicio</b><br><img src="docs/images/mobile-light-01-inicio.webp" width="180" alt="Inicio en móvil, tema claro"></td><td align="center"><b>Explorar</b><br><img src="docs/images/mobile-light-02-explorar.webp" width="180" alt="Explorar en móvil, tema claro"></td><td align="center"><b>Proveedor</b><br><img src="docs/images/mobile-light-03-proveedor.webp" width="180" alt="Proveedor en móvil, tema claro"></td><td align="center"><b>Reseñas</b><br><img src="docs/images/mobile-light-03b-resenas.webp" width="180" alt="Reseñas en móvil, tema claro"></td></tr>
<tr><td align="center"><b>Iniciar sesión</b><br><img src="docs/images/mobile-light-04-login.webp" width="180" alt="Iniciar sesión en móvil, tema claro"></td><td align="center"><b>Solicitar</b><br><img src="docs/images/mobile-light-05-solicitar.webp" width="180" alt="Solicitar en móvil, tema claro"></td><td align="center"><b>Mis solicitudes</b><br><img src="docs/images/mobile-light-06-mis-solicitudes.webp" width="180" alt="Mis solicitudes en móvil, tema claro"></td><td align="center"><b>Perfil y mascotas</b><br><img src="docs/images/mobile-light-10-perfil-propietario.webp" width="180" alt="Perfil y mascotas en móvil, tema claro"></td></tr>
<tr><td align="center"><b>Panel proveedor</b><br><img src="docs/images/mobile-light-07-panel-proveedor.webp" width="180" alt="Panel proveedor en móvil, tema claro"></td><td align="center"><b>Solicitudes recibidas</b><br><img src="docs/images/mobile-light-08-solicitudes-proveedor.webp" width="180" alt="Solicitudes recibidas en móvil, tema claro"></td><td align="center"><b>Mis servicios</b><br><img src="docs/images/mobile-light-09-servicios.webp" width="180" alt="Mis servicios en móvil, tema claro"></td><td align="center"><b>Perfil proveedor</b><br><img src="docs/images/mobile-light-11-perfil-proveedor.webp" width="180" alt="Perfil proveedor en móvil, tema claro"></td></tr>
<tr><td align="center"><b>Disponibilidad</b><br><img src="docs/images/mobile-light-12-disponibilidad.webp" width="180" alt="Disponibilidad en móvil, tema claro"></td></tr>
</table>

**Tema oscuro**

<table>
<tr><td align="center"><b>Inicio</b><br><img src="docs/images/mobile-dark-01-inicio.webp" width="180" alt="Inicio en móvil, tema oscuro"></td><td align="center"><b>Explorar</b><br><img src="docs/images/mobile-dark-02-explorar.webp" width="180" alt="Explorar en móvil, tema oscuro"></td><td align="center"><b>Proveedor</b><br><img src="docs/images/mobile-dark-03-proveedor.webp" width="180" alt="Proveedor en móvil, tema oscuro"></td><td align="center"><b>Reseñas</b><br><img src="docs/images/mobile-dark-03b-resenas.webp" width="180" alt="Reseñas en móvil, tema oscuro"></td></tr>
<tr><td align="center"><b>Iniciar sesión</b><br><img src="docs/images/mobile-dark-04-login.webp" width="180" alt="Iniciar sesión en móvil, tema oscuro"></td><td align="center"><b>Solicitar</b><br><img src="docs/images/mobile-dark-05-solicitar.webp" width="180" alt="Solicitar en móvil, tema oscuro"></td><td align="center"><b>Mis solicitudes</b><br><img src="docs/images/mobile-dark-06-mis-solicitudes.webp" width="180" alt="Mis solicitudes en móvil, tema oscuro"></td><td align="center"><b>Perfil y mascotas</b><br><img src="docs/images/mobile-dark-10-perfil-propietario.webp" width="180" alt="Perfil y mascotas en móvil, tema oscuro"></td></tr>
<tr><td align="center"><b>Panel proveedor</b><br><img src="docs/images/mobile-dark-07-panel-proveedor.webp" width="180" alt="Panel proveedor en móvil, tema oscuro"></td><td align="center"><b>Solicitudes recibidas</b><br><img src="docs/images/mobile-dark-08-solicitudes-proveedor.webp" width="180" alt="Solicitudes recibidas en móvil, tema oscuro"></td><td align="center"><b>Mis servicios</b><br><img src="docs/images/mobile-dark-09-servicios.webp" width="180" alt="Mis servicios en móvil, tema oscuro"></td><td align="center"><b>Perfil proveedor</b><br><img src="docs/images/mobile-dark-11-perfil-proveedor.webp" width="180" alt="Perfil proveedor en móvil, tema oscuro"></td></tr>
<tr><td align="center"><b>Disponibilidad</b><br><img src="docs/images/mobile-dark-12-disponibilidad.webp" width="180" alt="Disponibilidad en móvil, tema oscuro"></td></tr>
</table>

### Selector de tema y menú móvil

<table>
<tr>
<td><b>Selector de tema (escritorio)</b><br><img src="docs/images/desktop-selector-tema.webp" alt="Menú desplegable con las opciones Claro, Oscuro y Sistema"></td>
<td align="center"><b>Menú de navegación (móvil)</b><br><img src="docs/images/mobile-dark-menu.webp" width="220" alt="Menú lateral de navegación en móvil, tema oscuro"></td>
</tr>
</table>

### Sistema de diseño

<img src="docs/images/desktop-design-system.webp" alt="Página /design-system con colores, tipografía y componentes">

> Las capturas se regeneran con `python3 scripts/capture-screenshots.py` (ver [docs/README.md](./docs/README.md)). Vuelve a generarlas cuando cambie la interfaz.

## Stack

| Capa | Tecnología |
| --- | --- |
| Framework y routing | [TanStack Start](https://tanstack.com/start) + TanStack Router (rutas por archivos) |
| UI | React 19, TypeScript |
| Estilos | Tailwind CSS v4 (configuración en `src/styles.css`, sin `tailwind.config.js`) |
| Componentes base | shadcn/ui (estilo *new-york*) sobre Radix UI, iconos de Lucide |
| Formularios y validación | React Hook Form + Zod |
| Pruebas | Vitest + Testing Library |
| Despliegue | GitHub Pages mediante GitHub Actions (`.github/workflows/deploy.yml`) |

## Principios de diseño y arquitectura

### 1. Arquitectura basada en componentes

Todo se construye con componentes de React pequeños y reutilizables, organizados en **tres capas** donde cada una solo depende de la inferior:

```mermaid
flowchart TD
    R["Rutas — src/routes/*<br/>pantallas completas"] --> P["Componentes de dominio — src/components/petcare/*<br/>SiteHeader, ProviderCard, StatusBadge…"]
    P --> U["Primitivos de UI — src/components/ui/*<br/>Button, Card, Dialog, Input…"]
    U --> T["Design tokens — src/styles.css<br/>colores, tipografía, radios, sombras"]
    R -.-> S["Estado — src/lib/petcare/store.ts"]
    P -.-> S
```

| Capa | Carpeta | Responsabilidad |
| --- | --- | --- |
| Primitivos | `src/components/ui/` | Piezas genéricas de shadcn/Radix, sin conocimiento del negocio. |
| Componentes de dominio | `src/components/petcare/` | Piezas con lenguaje de PetCare (tarjetas de proveedor, badge de estado, layouts, menú de usuario). |
| Pantallas | `src/routes/` | Una ruta por archivo; componen componentes y leen el estado. |

### 2. Relación con Atomic Design

No se aplicó Atomic Design de forma estricta, pero la estructura se le parece bastante y sirve como vocabulario común para el equipo:

| Nivel Atomic Design | Equivalente en el proyecto |
| --- | --- |
| Átomos | `components/ui/` (`Button`, `Input`, `Badge`, `Label`…) y los tokens de `styles.css` |
| Moléculas | `FormField`, `StatCard`, `EmptyState`, `StatusBadge`, `SearchBar`, `PasswordInput` |
| Organismos | `SiteHeader`, `SiteFooter`, `ProviderShell`, `ProviderCard`, `ProviderRequests` |
| Plantillas | `PublicLayout`, `AuthLayout`, `ProviderShell` |
| Páginas | Archivos de `src/routes/` |

### 3. Design tokens (sistema de diseño)

- Los colores, la tipografía, los radios y las sombras viven como **variables CSS semánticas** (`--primary`, `--card`, `--muted-foreground`, `--success-soft`…) en `src/styles.css`, derivadas de la guía de marca (HEX → oklch).
- Los componentes usan nombres semánticos (`bg-card`, `text-muted-foreground`), **nunca colores fijos** (`bg-white`, `#fff`). Por eso el modo oscuro no tocó ningún componente: solo redefine los tokens.
- La página `/design-system` documenta colores, tipografía, espaciado e iconos; `/flujos` documenta los user flows y el customer journey; `/usabilidad` es la plantilla de pruebas con usuarios.

### 4. Estado centralizado y reglas de negocio en un solo lugar

- `src/lib/petcare/store.ts` usa `useSyncExternalStore` + `localStorage`, con datos iniciales en `seed.ts`. Cambiarlo por un backend implica reemplazar las acciones del store sin tocar las pantallas.
- Las transiciones de estado de una solicitud se validan solo en `canTransition` (pendiente → aceptada | rechazada, aceptada → finalizada) y están cubiertas por `src/test/petcare-rules.test.ts`.

### 5. Accesibilidad

- El estado nunca se comunica solo con color: `StatusBadge` combina color, icono y texto.
- Los pares de colores de texto/fondo cumplen contraste WCAG AA en ambos temas.
- Navegación con `aria-label`, `aria-current` y botones con etiqueta accesible.

### 6. Rutas protegidas por rol

La sesión existe solo en el cliente, así que `RequireRole` y el layout del proveedor deciden qué mostrar **después de hidratar**. Así el render en servidor nunca intenta adivinar al usuario.

## Modo oscuro

- Un botón en el header, en el panel del proveedor y en login/registro permite elegir **Claro**, **Oscuro** o **Sistema** (por defecto sigue la preferencia del sistema operativo).
- La preferencia se guarda en `localStorage` (`petcare-theme`) y se aplica como clase `.dark` en `<html>`.
- Un script inline en `<head>` (`THEME_INIT_SCRIPT` en `src/lib/theme.ts`) aplica el tema antes de pintar, para evitar un destello de tema claro.
- Los tokens oscuros están en `src/styles.css` dentro de `.dark`. Convención: en oscuro los colores `*-soft` son fondos tintados oscuros y los `*-strong` son textos claros.
- Al **imprimir** se usan siempre los tokens claros.
- Si agregas un componente nuevo, usa solo tokens semánticos y funcionará en ambos temas sin código extra.

## Documentación

La carpeta [`docs/`](./docs/README.md) amplía este README con diagramas Mermaid:

- [Arquitectura](./docs/ARQUITECTURA.md): capas, mapa de rutas, flujo de datos del store y propuesta de estructura de carpetas.
- [Modelo de datos](./docs/MODELO-DE-DATOS.md): entidades, relaciones y estados de una solicitud.
- [Flujos](./docs/FLUJOS.md): recorridos de propietario y proveedor, ciclo de vida de una solicitud, protección por rol.
- [Temas](./docs/TEMAS.md): cómo funciona el modo oscuro y reglas para mantenerlo.
- [CI/CD](./docs/CI-CD.md): workflows, pruebas y healthchecks.

## Estructura del proyecto

```
src/
├── routes/              Una pantalla por archivo (TanStack Router, ver src/routes/README.md)
├── components/
│   ├── ui/              Primitivos shadcn/Radix
│   └── petcare/         Componentes de dominio (layouts, tarjetas, badges, menús…)
├── lib/
│   ├── petcare/         store, seed, tipos, categorías y formato
│   ├── theme.ts         Tema claro/oscuro
│   └── utils.ts         Utilidades (cn)
├── hooks/               Hooks genéricos
├── assets/              Imágenes
├── styles.css           Tailwind v4 + design tokens
└── test/                Pruebas (reglas de negocio, rutas, tema)

docs/                    Documentación con diagramas Mermaid
scripts/                 healthcheck.sh (lo usan los workflows)
.github/workflows/       ci.yml, deploy.yml, healthcheck.yml
```

`src/routeTree.gen.ts` se genera automáticamente: no se edita a mano.

## Development

Necesitas Node.js y npm — [instalar con nvm](https://github.com/nvm-sh/nvm#installing-and-updating). El repositorio incluye `bun.lock` (usado por el workflow de despliegue) y `package-lock.json`; con cualquiera de los dos gestores funciona.

```sh
git clone https://github.com/Jhoncito77/complete-app-prototype.git
cd complete-app-prototype
npm install
npm run dev
```

| Script | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción (`GITHUB_PAGES=true` genera la versión SPA para Pages) |
| `npm test` | Pruebas con Vitest |
| `npm run lint` | ESLint (incluye reglas de Prettier) |
| `npm run format` | Formatea con Prettier |

## Despliegue

Cada push a `main` ejecuta `.github/workflows/deploy.yml`: instala con Bun, corre las pruebas, compila con `GITHUB_PAGES=true` (base `/complete-app-prototype/` y modo SPA), publica en GitHub Pages y por último ejecuta un **healthcheck** sobre la URL publicada.

## Integración continua y healthchecks

| Workflow | Cuándo | Qué hace |
| --- | --- | --- |
| `ci.yml` | Pull Requests y ramas ≠ `main` | `tsc --noEmit` + pruebas y lint (bloquean); build, servido local y healthcheck |
| `deploy.yml` | Push a `main` | Pruebas → build → deploy → healthcheck post-deploy |
| `healthcheck.yml` | Diario y manual | Healthcheck del sitio en producción |

`scripts/healthcheck.sh <url> [intentos] [pausa]` verifica que la URL responda 200, que el HTML sea la app, que esté el script del tema y que la hoja de estilos se descargue, con reintentos. Detalle y diagramas en [docs/CI-CD.md](./docs/CI-CD.md).

## Cómo contribuir

1. Crea una rama desde `main`: `git switch -c feature/<tema-corto>`.
2. Haz commits pequeños y con mensajes claros.
3. Antes de abrir el Pull Request corre `npm test`, `npx tsc --noEmit` y `npm run build` (es lo mismo que valida el CI).
4. No reescribas el historial ya publicado (el proyecto está conectado a Lovable; ver `AGENTS.md`).

La guía completa (convención de commits, reglas del proyecto, checklist de revisión) está en [CONTRIBUTING.md](./CONTRIBUTING.md). Al abrir un issue o un Pull Request, GitHub carga automáticamente las plantillas de `.github/`.

## Qué podemos mejorar

Ordenado de mayor a menor impacto según lo que se observó al revisar el código:

**Calidad y automatización**
- **Hacer obligatorio el CI.** Ya existe `ci.yml` (pruebas, typecheck, build y healthcheck); falta activar *branch protection* en `main` para exigir que pase antes de fusionar.
- **Un solo gestor de paquetes.** Mantener `bun.lock` y `package-lock.json` a la vez puede producir versiones distintas entre local y CI.
- **Más pruebas.** Hoy solo hay pruebas de reglas de negocio, de rutas y del tema. Faltan pruebas de componentes (`RequireRole`, `StatusBadge`, formularios) y de los flujos completos (registro → solicitud → aceptación), idealmente end-to-end con Playwright dentro de `ci.yml`.

**Arquitectura**
- **Organizar `components/petcare/`.** Tiene ~20 archivos en un solo nivel; separar por rol (`layout/`, `requests/`, `providers/`, `shared/`). La propuesta y el plan de migración están en [docs/ARQUITECTURA.md](./docs/ARQUITECTURA.md); conviene hacerlo en un PR aparte cuando no haya ramas con cambios pendientes en esos archivos.
- **Un componente por archivo.** `common.tsx` y `cards.tsx` agrupan varios componentes; separarlos facilita encontrarlos y probarlos.
- **Dividir `store.ts`** (≈280 líneas) por dominio: sesión, solicitudes, servicios, mascotas.
- **Validar lo que se lee de `localStorage`** con Zod (ya es dependencia). Hoy un cambio en `SEED_VERSION` descarta los datos guardados y un JSON dañado no se valida campo a campo.
- **Backend real.** Reemplazar las acciones del store por llamadas a una API (autenticación y base de datos reales). Mientras tanto, las contraseñas del prototipo no son seguras y no deben reutilizarse.

**Producto y experiencia**
- **Accesibilidad.** Pasar una auditoría con axe/Lighthouse, añadir un *skip link* y revisar el manejo del foco en diálogos y en el cambio de rutas.
- **Internacionalización.** Los textos están escritos directamente en español en los componentes; extraerlos a un diccionario permitiría agregar otros idiomas.
- **Modo oscuro, siguientes pasos.** Mostrar también la paleta oscura en `/design-system` (hoy la tabla de colores lista solo los HEX del tema claro), revisar los gráficos de `/proveedor/reportes` en ambos temas y atenuar levemente las fotografías en oscuro.
- **Documentación visual.** Añadir capturas de pantalla (claro y oscuro) a este README.

## Reglas del proyecto

Las reglas para quienes editan el código (incluidas herramientas de IA) están en [`AGENTS.md`](./AGENTS.md).
