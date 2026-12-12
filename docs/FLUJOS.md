# Flujos

La ruta `/flujos` de la app muestra estos recorridos con enlaces a las pantallas reales. Aquí se documentan en forma de diagrama.

## Flujo del propietario

```mermaid
flowchart TD
    A([Inicio /]) --> B{¿Tiene sesión?}
    B -- No --> C["Iniciar sesión / Registrarse"]
    B -- Sí --> D
    C --> D["Explorar servicios /explorar"]
    D --> E["Elegir categoría, ciudad,<br/>calificación mínima y orden"]
    E --> F["Ver resultados"]
    F --> G["Detalle del proveedor<br/>servicios y reseñas"]
    G --> H["Solicitar servicio<br/>mascota, fecha, hora, notas"]
    H --> I["Confirmación de envío"]
    I --> J["Mis solicitudes"]
    J --> K(["Consultar estado"])
    J --> L{"¿Finalizada y<br/>sin calificar?"}
    L -- Sí --> M["Calificar servicio<br/>1-5 estrellas + comentario"]
    M --> N(["Reseña visible en el<br/>perfil del proveedor"])
```

## Flujo del proveedor

```mermaid
flowchart TD
    A([Login]) --> B["Panel del proveedor"]
    B --> C["Solicitudes recibidas"]
    C --> D["Revisar detalle"]
    D --> E{"¿Puede atenderla?"}
    E -- Sí --> F["Aceptar<br/>(con confirmación)"]
    E -- No --> G["Rechazar<br/>(con confirmación)"]
    F --> H(["Estado actualizado: aceptada"])
    G --> I(["Estado actualizado: rechazada"])
    H --> J["Marcar como finalizada<br/>cuando se presta el servicio"]
    B --> K["Mis servicios: crear, publicar, editar"]
    B --> L["Reportes"]
    B --> R["Reseñas recientes<br/>y calificación promedio"]
```

## Ciclo de vida de una solicitud (propietario ↔ proveedor)

```mermaid
sequenceDiagram
    actor O as Propietario
    participant App as PetCare (store)
    actor P as Proveedor

    O->>App: createRequest(servicio, mascota, fecha, hora)
    App-->>O: solicitud "pendiente" + confirmación
    P->>App: abre Solicitudes recibidas
    App-->>P: lista con la nueva solicitud
    alt Acepta
        P->>App: updateRequestStatus(id, "aceptada")
    else Rechaza
        P->>App: updateRequestStatus(id, "rechazada")
    end
    App-->>O: estado visible en Mis solicitudes (StatusBadge + historial)
    opt Si fue aceptada
        P->>App: updateRequestStatus(id, "finalizada")
        App-->>O: estado "finalizada" + botón "Calificar servicio"
        O->>App: addReview(id, estrellas, comentario)
        App-->>P: reseña en su panel y en su perfil público
    end
```

## Protección de áreas por rol

La sesión vive solo en el navegador, por eso `RequireRole` decide **después de hidratar** (así el servidor nunca adivina al usuario).

```mermaid
flowchart TD
    A["Entrar a /propietario/* o /proveedor/*"] --> B{"¿Hidratado?"}
    B -- No --> C["Mostrar esqueleto de carga"]
    C --> B
    B -- Sí --> D{"¿Hay sesión?"}
    D -- No --> E["Pantalla 'Inicia sesión para continuar'<br/>enlaces a login y registro"]
    D -- Sí --> F{"¿El rol coincide?"}
    F -- No --> G["Pantalla 'Esta sección es para otro tipo de cuenta'<br/>botón a su propio panel"]
    F -- Sí --> H["Renderizar la página"]
```

## Customer journey (propietario)

```mermaid
journey
    title Recorrido del propietario
    section Descubrimiento
      Conoce PetCare: 5: Propietario
    section Exploración
      Busca una categoría: 5: Propietario
    section Evaluación
      Compara proveedores: 3: Propietario
    section Solicitud
      Envía una solicitud: 3: Propietario
    section Seguimiento
      Consulta el estado: 2: Propietario
```

Las puntuaciones reflejan las emociones de la tabla de `/flujos`: curiosidad (alta), duda (media) e incertidumbre (baja) en el seguimiento, que es la etapa con más oportunidad de mejora.
