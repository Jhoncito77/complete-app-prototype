# Documentación de PetCare

Índice de la documentación técnica. Los diagramas están escritos en [Mermaid](https://mermaid.js.org/) y GitHub los renderiza directamente.

| Documento | Contenido |
| --- | --- |
| [ARQUITECTURA.md](./ARQUITECTURA.md) | Capas, mapa de rutas, flujo de datos del store, estructura de carpetas actual y propuesta |
| [MODELO-DE-DATOS.md](./MODELO-DE-DATOS.md) | Entidades, relaciones y máquina de estados de las solicitudes |
| [FLUJOS.md](./FLUJOS.md) | Flujos de propietario y proveedor, ciclo de vida de una solicitud y protección por rol |
| [TEMAS.md](./TEMAS.md) | Cómo funciona el modo oscuro y cómo mantenerlo al crear componentes |
| [CI-CD.md](./CI-CD.md) | Workflows de GitHub Actions, pruebas y healthchecks |
| [CONTRIBUTING.md](../CONTRIBUTING.md) | Flujo de ramas, commits, reglas del proyecto y checklist de Pull Requests |

> Los diagramas reflejan el código al momento de escribirse. Si cambias rutas, el modelo de datos o los workflows, actualiza también el diagrama correspondiente en el mismo Pull Request.

## Capturas de pantalla

Las imágenes de `docs/images/` (escritorio y móvil, tema claro y oscuro) las genera `scripts/capture-screenshots.py` con la app corriendo:

```sh
pip install playwright pillow && playwright install chromium
npm run dev -- --port 5199 &
python3 scripts/capture-screenshots.py            # usa --base y --out para cambiar URL o carpeta
```

Si ya tienes Chrome instalado, define `CHROME_PATH` con su ruta en lugar de ejecutar `playwright install`. Los nombres siguen el patrón `<dispositivo>-<tema>-<NN>-<pantalla>.webp` y son los que referencia el README. Si añades una pantalla nueva, agrégala al script y a la sección "Capturas de la app" del README.
