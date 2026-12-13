# Temas claro y oscuro

## Cómo se decide el tema

```mermaid
flowchart TD
    A["Carga de la página"] --> B["Script inline en &lt;head&gt;<br/>(THEME_INIT_SCRIPT)"]
    B --> C{"localStorage<br/>petcare-theme"}
    C -- "dark" --> D["Añadir clase .dark a &lt;html&gt;"]
    C -- "light" --> E["Sin clase .dark"]
    C -- "system / vacío" --> F{"prefers-color-scheme: dark"}
    F -- Sí --> D
    F -- No --> E
    D --> G["Se pinta la página ya con el tema correcto<br/>(sin destello)"]
    E --> G
    G --> H["React hidrata y ThemeToggle<br/>lee la preferencia"]
```

## Cambio desde la interfaz

```mermaid
sequenceDiagram
    actor U as Persona
    participant T as ThemeToggle
    participant M as theme.ts
    participant DOM as Elemento html
    participant LS as localStorage

    U->>T: elige Claro / Oscuro / Sistema
    T->>M: setTheme(preferencia)
    M->>LS: guarda petcare-theme
    M->>DOM: toggle(.dark) + color-scheme
    M-->>T: notifica (useThemePreference)
    M-->>T: notifica (useResolvedTheme → Toaster de sonner)
    Note over M,DOM: En modo "Sistema" también escucha<br/>los cambios del sistema operativo.
```

## Reglas para mantenerlo

1. **Usa solo tokens semánticos** de `src/styles.css`: `bg-background`, `bg-card`, `text-foreground`, `text-muted-foreground`, `border-border`, `bg-lavender`, etc. Evita `bg-white`, `text-black` o colores HEX en componentes.
2. **Estados con par `soft` + `strong`**: `bg-success-soft text-success-strong`. En oscuro el par se invierte solo (fondo tintado oscuro, texto claro).
3. **Primario**: en oscuro es más claro y su texto (`primary-foreground`) es oscuro. No uses `text-white` sobre `bg-primary`; usa `text-primary-foreground`.
4. **Si necesitas un color nuevo**, agrégalo como variable en `:root` **y** en `.dark`, y regístralo en `@theme inline`.
5. **Contraste**: el texto debe cumplir WCAG AA (4.5:1). Los valores oscuros actuales se verificaron con ese criterio.
6. **Impresión**: los tokens oscuros están dentro de `@media screen`, así que al imprimir siempre se usan los claros.
7. **Iconos que dependen del tema**: usa la variante `dark:` de Tailwind (`dark:hidden`, `hidden dark:block`) en vez de estado de React, así coinciden desde el primer pintado.

## Archivos

| Archivo | Rol |
| --- | --- |
| `src/styles.css` | Tokens `:root` (claro) y `.dark` (oscuro) |
| `src/lib/theme.ts` | Preferencia, aplicación del tema, hooks y script anti-parpadeo |
| `src/components/petcare/ThemeToggle.tsx` | Selector de tema |
| `src/routes/__root.tsx` | Inserta el script en `<head>` |
| `src/components/ui/sonner.tsx` | Toasts siguen el tema activo |
| `src/test/theme.test.ts` | Pruebas del tema |
