# CI/CD y healthchecks

Tres workflows en `.github/workflows/` y un script compartido, `scripts/healthcheck.sh`.

```mermaid
flowchart LR
    subgraph PR["Pull Request / rama de trabajo — ci.yml"]
        direction TB
        T["test<br/>tsc --noEmit + vitest"]
        L["lint<br/>eslint + prettier"]
        B["build-healthcheck<br/>build SPA + servir + healthcheck"]
        T --> B
    end

    subgraph MAIN["Push a main — deploy.yml"]
        direction TB
        BT["build<br/>tests + build + fallback SPA"]
        D["deploy<br/>GitHub Pages"]
        H["healthcheck<br/>post-deploy sobre la URL publicada"]
        BT --> D --> H
    end

    subgraph CRON["Diario y manual — healthcheck.yml"]
        LS["live-site<br/>healthcheck del sitio publicado"]
    end

    PR -- "merge" --> MAIN
    MAIN -. "el sitio queda vigilado" .-> CRON
```

## Qué verifica cada workflow

| Workflow | Cuándo corre | Qué hace | ¿Bloquea? |
| --- | --- | --- | --- |
| `ci.yml` → `test` | PR y push a ramas ≠ `main` | `tsc --noEmit` y `vitest run` | Sí |
| `ci.yml` → `lint` | Igual | `eslint .` (incluye las reglas de Prettier) | Sí. Si falla por formato, ejecuta `npm run format` |
| `ci.yml` → `build-healthcheck` | Tras `test` | Compila con `GITHUB_PAGES=true`, sirve el build en `/complete-app-prototype/` y ejecuta el healthcheck | Sí |
| `deploy.yml` → `build` | Push a `main` | Tests, build y artefacto de Pages | Sí |
| `deploy.yml` → `healthcheck` | Tras `deploy` | Healthcheck de la URL publicada (8 intentos, 15 s) | Marca el workflow en rojo si el sitio no responde |
| `healthcheck.yml` | Diario 06:17 (Colombia) y manual | Healthcheck del sitio en producción (5 intentos, 15 s) | Notifica por el fallo del workflow |

## Healthcheck (`scripts/healthcheck.sh`)

```mermaid
flowchart TD
    S(["healthcheck.sh URL intentos pausa"]) --> A{"GET URL<br/>¿HTTP 200?"}
    A -- No --> R
    A -- Sí --> B{"¿El HTML contiene 'PetCare'?"}
    B -- No --> R
    B -- Sí --> C{"¿Está el script de tema<br/>'petcare-theme'?"}
    C -- No --> R
    C -- Sí --> D{"¿La hoja de estilos<br/>del HTML responde 200?"}
    D -- No --> R
    D -- Sí --> OK(["Healthcheck OK — exit 0"])
    R{"¿Quedan intentos?"} -- Sí --> W["Esperar y reintentar"] --> A
    R -- No --> F(["Healthcheck FALLÓ — exit 1"])
```

Uso local:

```sh
GITHUB_PAGES=true npm run build
mkdir -p /tmp/site/complete-app-prototype
cp -r .output/public/. /tmp/site/complete-app-prototype/
cp .output/public/_shell.html /tmp/site/complete-app-prototype/index.html
python3 -m http.server 8080 --directory /tmp/site &
scripts/healthcheck.sh http://127.0.0.1:8080/complete-app-prototype/ 3 2
```

## Siguientes pasos sugeridos

- Hacer obligatorios los checks `test`, `lint` y `build-healthcheck` con **branch protection** en `main` (Settings → Branches).
- Añadir un `.gitattributes` con `* text=auto eol=lf` para que en Windows no aparezcan errores `Delete ␍` de Prettier en local.
- Añadir una prueba end-to-end (Playwright) del flujo registro → solicitud → aceptación y ejecutarla en `ci.yml`.
