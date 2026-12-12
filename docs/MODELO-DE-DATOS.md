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
    }
    PROVIDER {
        string id
        string name
        CategoryId category
        string city
        string neighborhood
        string schedule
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
```

Además, `PetCareState` guarda `sessionUserId` (sesión actual), `usability` (notas de pruebas de usabilidad) y `version` (se compara con `SEED_VERSION`).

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
