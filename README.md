# Veintiuno · Blackjack (Frontend)

Frontend del Proyecto Interdisciplinar 2: **HTML5 semántico + CSS3 + JavaScript nativo (ES6+)**, sin frameworks, sin Tailwind y sin paso de compilación. Es una web de Blackjack clásico (sin apuestas).

## Cómo arrancarlo (Hito 1 · MySQL + API REST)

1. **Base de datos:** ejecuta en MySQL `database/schema.sql` y después `database/seed.sql`.
2. **Backend:** en `backend/`, copia `.env.example` como `.env` y pon tus credenciales de MySQL. Luego:
   ```
   cd backend
   npm install
   npm run dev
   ```
3. **Frontend:** abre `http://localhost:3000` (Express sirve la web) o `index.html` con Live Server (puerto 5500, autorizado por CORS).

Las partidas se leen de MySQL a través de la API; `mockData.js` ya no existe. Las cuentas y las partidas que registras o juegas siguen guardándose en el navegador hasta el siguiente hito.

### Endpoints (solo lectura)

| Método | Ruta | Descripción | Códigos |
|---|---|---|---|
| GET | `/api/partidas` | Listado con resultado, barajas y jugador (`INNER JOIN`). Filtros opcionales `?resultado=Victoria&q=texto` | 200 · 500 |
| GET | `/api/partidas/:id` | Una partida | 200 · 400 · 404 · 500 |
| GET | `/api/partidas/estadisticas` | Recuento por resultado (`LEFT JOIN` + `GROUP BY`) | 200 · 500 |
| GET | `/api/resultados` | Catálogo de resultados | 200 · 500 |
| GET | `/api/barajas` | Catálogo de barajas | 200 · 500 |
| GET | `/api/health` | Estado de la conexión con MySQL | 200 · 500 |

## Páginas

| Página | Archivo | Contenido |
|---|---|---|
| Dashboard | `index.html` | Hero, estadísticas, buscador, filtros y grid de tarjetas |
| Login | `pages/login.html` | Formulario de acceso + modo invitado |
| Registro | `pages/registro.html` | Formulario de alta con validación |
| Crear | `pages/crear.html` | Formulario de inserción: registrar una partida |
| Detalle | `pages/detalle.html?id=…` | Ficha detallada de una partida |
| Jugar | `pages/jugar.html` | Mesa de Blackjack (pedir, plantarse, doblar, dividir) |
| Guía de estilos | `pages/guia-estilos.html` | Sistema de diseño |

La documentación técnica completa está en **[MEMORIA.md](MEMORIA.md)**.
