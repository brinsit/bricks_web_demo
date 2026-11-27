# bricks_web_demo

Sitio web de Bricks con tres secciones: **Personas**, **Comercios** y **Comunidades**, basado en el Mapa de Negocio BRICKS.

## Desarrollo

```bash
npm install
npx next dev -p 3001
```

Abrí http://localhost:3001

## Rutas

- `/` Personas (app Bricks M2V, beneficios y descarga)
- `/personas/[slug]` detalle de cada función de la app (contenido en `src/lib/personas.ts`)
- `/comercios` Mi Comercio, MPOS y servicios para empresas
- `/comunidades` app propia para comunidades y clubes que ya están con Bricks

## Variables de entorno

- `NEXT_PUBLIC_BENEFITS_URL`: URL del sitio de beneficios (botón "Ver beneficios" en Personas).
- `NEXT_PUBLIC_APP_VERSION`: versión que se muestra en el footer.
