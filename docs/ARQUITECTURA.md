# Arquitectura

## Capas

Cada capa solo depende de la que tiene debajo. El estado (`store`) es transversal.

```mermaid
flowchart TD
    subgraph Pantallas["Pantallas — src/routes"]
        R1["Públicas<br/>/, /explorar, /login, /registro"]
        R2["Propietario<br/>/propietario/*, /solicitar/:id"]
        R3["Proveedor<br/>/proveedor/*"]
        R4["Documentación del producto<br/>/design-system, /flujos, /usabilidad"]
    end
    subgraph Dominio["Componentes de dominio — src/components/petcare"]
        D1["Layouts<br/>PublicLayout, AuthLayout, ProviderShell"]
        D2["Navegación<br/>SiteHeader, SiteFooter, UserMenu, ThemeToggle"]
        D3["Piezas de negocio<br/>ProviderCard, StatusBadge, ProviderRequests"]
        D4["Compartidos<br/>FormField, StatCard, EmptyState, PageHeader"]
    end
    subgraph UI["Primitivos — src/components/ui (shadcn/Radix)"]
        U1["Button, Card, Dialog, Input, Select, Tabs…"]
    end
    subgraph Base["Base visual"]
        T["Design tokens<br/>src/styles.css"]
        TH["Tema<br/>src/lib/theme.ts"]
    end
    subgraph Estado["Estado — src/lib/petcare"]
        S["store.ts<br/>useSyncExternalStore + localStorage"]
        SD["seed.ts<br/>datos de ejemplo"]
        TY["types.ts"]
    end

    Pantallas --> Dominio --> UI --> T
    TH --> T
    Pantallas --> S
    Dominio --> S
    S --> SD
    S --> TY
```

## Mapa de rutas

Rutas por archivo con TanStack Router. `propietario` y `proveedor` son *layout routes*: protegen a sus hijas según el rol de la sesión.

```mermaid
flowchart LR
    root(["__root.tsx<br/>shell HTML, tema, toasts"])

    root --> idx["/ <br/>index.tsx"]
    root --> login["/login"]
    root --> reg["/registro"]
    root --> exp["/explorar"]
    root --> prov["/proveedores/:providerId"]
    
    root --> sol["/solicitar/:serviceId<br/>(RequireRole: propietario)"]

    root --> own["/propietario<br/>(RequireRole: propietario)"]
    own --> own1["index — Panel"]
    own --> own2["solicitudes"]
    own --> own3["perfil — Perfil y mascotas"]

    root --> pv["/proveedor<br/>(ProviderShell + RequireRole: proveedor)"]
    pv --> pv1["index — Panel"]
    pv --> pv2["solicitudes"]
    pv --> pv3["servicios"]
    pv --> pv4["reportes"]
    pv --> pv5["perfil"]

    root --> ds["/design-system"]
    root --> fl["/flujos"]
    root --> us["/usabilidad"]
```

## Flujo de datos del store

Las pantallas nunca escriben en `localStorage` directamente: llaman a acciones del store, que actualizan el estado, lo persisten y notifican a los componentes suscritos.

```mermaid
sequenceDiagram
    participant UI as Componente / Ruta
    participant H as usePetCare() (useSyncExternalStore)
    participant S as store.ts
    participant LS as localStorage

    UI->>H: se suscribe
    H->>S: subscribe(listener)
    S->>LS: load() (primera vez)
    LS-->>S: estado guardado o SEED
    S-->>UI: snapshot actual

    UI->>S: createRequest(...) / updateRequestStatus(...)
    S->>S: setState(updater)
    S->>LS: persist()
    S-->>UI: listeners → nuevo snapshot → re-render

    Note over S,LS: Si cambia SEED_VERSION se descarta el estado guardado.<br/>El evento "storage" sincroniza varias pestañas.
```

## Estructura de carpetas

### Actual

```
src/
├── routes/                 Una pantalla por archivo
├── components/
│   ├── ui/                 Primitivos shadcn/Radix
│   └── petcare/            ~20 archivos al mismo nivel
├── lib/
│   ├── petcare/            store, seed, types, categories, format, images
│   ├── theme.ts
│   └── utils.ts
├── hooks/
├── assets/
├── styles.css
└── test/
```

### Propuesta (no aplicada todavía)

`components/petcare/` crece sin subcarpetas y `store.ts` concentra todos los dominios. Esta es la estructura sugerida para el siguiente paso:

```
src/
├── routes/                       (sin cambios: el router las exige aquí)
├── components/
│   ├── ui/                       (sin cambios: lo gestiona shadcn)
│   ├── layout/                   PublicLayout, AuthLayout, ProviderShell, SiteHeader, SiteFooter, DemoNotice
│   ├── shared/                   Logo, ThemeToggle, UserMenu, PasswordInput, SearchBar,
│   │                             PageHeader, EmptyState, FormField, StatCard, SectionTitle
│   ├── requests/                 StatusBadge, RequestHistory, ProviderRequests, ConfirmDialog
│   └── providers/                ProviderCard, CategoryCard
├── lib/
│   ├── petcare/
│   │   ├── store/
│   │   │   ├── index.ts          usePetCare, useSession, useHydrated, resetDemo
│   │   │   ├── core.ts           load / persist / setState / subscribe
│   │   │   ├── session.ts        login, loginAs, logout, register
│   │   │   ├── requests.ts       createRequest, canTransition, updateRequestStatus
│   │   │   ├── services.ts       upsertService, setServicePublished, deleteService
│   │   │   └── pets.ts           addPet, removePet, updateUser, updateProvider
│   │   ├── seed.ts, types.ts, categories.ts, format.ts, images.ts
│   └── theme.ts
└── test/
```

**Cómo migrar sin dolor**

1. Hacerlo en un Pull Request aparte, **sin cambios de lógica**, y avisar al equipo antes de fusionarlo: mover archivos genera conflictos en cualquier rama que los edite.
2. Mover una carpeta por commit (`layout/`, luego `shared/`, etc.) usando `git mv` para conservar el historial.
3. Reexportar con `index.ts` por carpeta para que los imports `@/components/petcare/...` puedan actualizarse gradualmente.
4. Correr `npm test` y `npm run build` tras cada commit.
