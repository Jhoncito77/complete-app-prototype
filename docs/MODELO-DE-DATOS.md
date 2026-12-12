# Modelo de datos

Definido en `src/lib/petcare/types.ts`. Todo el estado es un único objeto (`PetCareState`) persistido en `localStorage` bajo la clave `petcare-prototipo`.

## Entidades y relaciones

```mermaid
erDiagram
    USER ||--o{ PET : "tiene (propietario)"
    USER |o--o| PROVIDER : "administra (proveedor)"
    PROVIDER ||--o{ SERVICE : publica
    SERVICE ||--o{ SERVICE_REQUEST : "es solicitado en"
    USER ||--o{ SERVICE_REQUEST : "envía (propietario)"
    PROVIDER ||--o{ SERVICE_REQUEST : recibe
    SERVICE_REQUEST ||--|{ STATUS_EVENT : "registra historial"
    SERVICE_REQUEST ||--o| REVIEW : "se califica en (si está finalizada)"
    PROVIDER ||--o{ REVIEW : recibe
    USER ||--o{ REVIEW : "escribe (propietario)"

    USER {
        string id
        Role role "propietario | proveedor"
        string name
        string email
        string password "solo prototipo"
        string providerId "si es proveedor"
    }
    PET {
        string id
        string name
        string species "Perro | Gato | Otro"
        string breed
        string age
        string notes "opcional: alergias, cuidados"
    }
    PROVIDER {
        string id
        string name
        CategoryId category
        string city
        string neighborhood
        string schedule
        Availability availability "24/7 por defecto o días y horas"
    }
    SERVICE {
        string id
        string providerId
        string name
        CategoryId category
        number price "null = a consultar"
        boolean published
    }
    SERVICE_REQUEST {
        string id
        string serviceId
        string providerId
        string ownerId
        string petName
        string date
        string time
        RequestStatus status
    }
    STATUS_EVENT {
        RequestStatus status
        string at "ISO"
        string note
    }
    REVIEW {
        string id
        string requestId "única por solicitud"
        string providerId
        string ownerId
        string ownerName
        number rating "entero 1-5"
        string comment
        string createdAt "ISO"
    }
```

Además, `PetCareState` guarda `sessionUserId` (sesión actual), `usability` (notas de pruebas de usabilidad) y `version` (se compara con `SEED_VERSION`).

### Versiones y migración

`SEED_VERSION` es hoy **3** (la versión 2 agregó `reviews`; la versión 3 agrega disponibilidad al proveedor). Al cargar, `migrateState` en `store.ts` lleva los datos de versiones anteriores a la versión actual sin perder solicitudes: quienes no tenían disponibilidad configurada reciben 24/7. Una versión desconocida se descarta y se vuelve al seed. Si cambias la forma de `PetCareState`, sube `SEED_VERSION` y agrega el paso correspondiente en `migrateState`.

La disponibilidad permite indicar 24/7 o días de la semana y un intervalo horario. El formulario de solicitud deshabilita días no laborables y ofrece únicamente las horas que coinciden con ese intervalo.

## Estados de una solicitud

La única fuente de verdad de las transiciones es `canTransition` en `store.ts`, cubierta por `src/test/petcare-rules.test.ts`.

```mermaid
stateDiagram-v2
    [*] --> pendiente: propietario envía la solicitud
    pendiente --> aceptada: proveedor acepta
    pendiente --> rechazada: proveedor rechaza
    aceptada --> finalizada: servicio prestado
    rechazada --> [*]
    finalizada --> [*]
```

| Estado | Significado | Quién lo cambia |
| --- | --- | --- |
| `pendiente` | Enviada, esperando respuesta | — (estado inicial) |
| `aceptada` | La reserva queda confirmada | Proveedor |
| `rechazada` | El proveedor no puede atenderla | Proveedor |
| `finalizada` | El servicio ya se prestó | Proveedor |

Cualquier otra transición es ignorada por `updateRequestStatus`.

## Reseñas

La regla vive en `canReview` (`store.ts`) y `addReview` la aplica antes de guardar:

- Solo el **propietario** de la solicitud puede calificarla.
- Solo cuando la solicitud está **`finalizada`**.
- **Una reseña por solicitud**. No se edita ni se borra en el prototipo.
- `rating` es un entero de 1 a 5. El comentario es opcional (máximo 300 caracteres en la UI).

El promedio de un proveedor se calcula con `providerRating` (redondeado a un decimal; `null` si no tiene reseñas). Se muestra en las tarjetas de `/explorar`, en el detalle del proveedor y en el panel del proveedor. En `/explorar` se puede ordenar por calificación y filtrar por "4 estrellas o más" (`searchProviders` en `src/lib/petcare/explore.ts`).
