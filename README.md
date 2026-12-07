# Salad Lovers

Sitio web multipágina para **Salad Lovers**, marca bogotana de ensaladas, bowls y jugos frescos. Construido con React, TypeScript, Tailwind CSS y animaciones GSAP; pedidos por WhatsApp sin backend.

![Vista previa de Salad Lovers](./public/og.jpg)

**Demo en vivo:** https://salad-lovers.vercel.app · **Repo:** https://github.com/devdreico/salad-lovers

> El dominio `saladlovers.co` es un supuesto de marca. Cuando se confirme, hay que actualizar `canonical`, `og:url`, `public/robots.txt` y `public/sitemap.xml`.

## Stack

- **React 19** + **TypeScript** + **Vite 6**
- **Tailwind CSS 3.4** con sistema de diseño propio
- **React Router 6** (5 rutas + 404)
- **GSAP + ScrollTrigger** para entrada y parallax
- **lucide-react** para iconografía
- **Vercel** para despliegue (rewrites SPA en `vercel.json`)

## Empezar

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # typecheck + build de producción
npm run preview   # sirve /dist
```

Requiere Node 18 o superior.

## Rutas

| Ruta | Página |
| --- | --- |
| `/` | Inicio |
| `/menu` | Menú con búsqueda y filtros |
| `/nosotros` | Historia, valores, equipo |
| `/planes` | Planes semanales y comparador |
| `/contacto` | Formulario, ubicación y FAQ |
| `*` | 404 |

## Funcionalidad

- **Pedido local**: añadir productos, cantidades, persistencia en `localStorage`, entrega/recogida, nota y nombre.
- **Checkout por WhatsApp**: genera el mensaje con ítems, subtotal, domicilio y total. Sin pasarela ni backend.
- **Menú filtrable**: categorías, búsqueda por ingrediente y filtro vegano.
- **Formulario de contacto** con validación accesible; abre WhatsApp con el mensaje.
- **Diseño responsive** verificado en 390, 768 y 1280 px, sin overflow horizontal.
- **Accesibilidad**: auditoría axe-core sin violaciones en las 5 rutas (contraste AA, landmarks, jerarquía de encabezados), skip link, foco visible, trampa de foco y cierre con `Esc` en el drawer, `prefers-reduced-motion`.
- **SEO**: títulos y descripciones por ruta, Open Graph, `canonical`, `robots.txt` y `sitemap.xml`.

## Personalizar

Todo el contenido editable vive en `src/data`:

| Archivo | Qué controla |
| --- | --- |
| `site.ts` | Marca, contacto, dirección, horarios, zonas, domicilio, métricas |
| `menu.ts` | Productos, precios, categorías, etiquetas y datos nutricionales |
| `plans.ts` | Planes y tabla comparativa |
| `faqs.ts` | Preguntas de planes |
| `testimonials.ts` | Reseñas |

- **Logo**: `public/brand/logo.webp` (reemplazar por SVG/PNG oficial).
- **Imágenes**: `public/img/*.jpg` (fotografías de referencia de Unsplash; sustituir por fotografía propia).
- **WhatsApp**: `site.whatsapp` (formato internacional sin `+`).
- **Colores y tipografías**: `tailwind.config.js` + `src/index.css`.

Los supuestos de contenido y las preguntas pendientes para el cliente están en **[CONTENT.md](./CONTENT.md)**.

## Estructura

```
src/
  components/
    brand/      Logo y doodles SVG
    layout/     Navbar, Footer, Layout + animaciones
    menu/       Tarjeta de producto
    order/      Drawer, FAB y toast del pedido
    ui/         Button, Accordion, Marquee, SectionHeading…
  context/      Estado del pedido
  data/         Contenido editable
  lib/          WhatsApp, metadatos, utilidades
  pages/        Inicio, Menú, Nosotros, Planes, Contacto, 404
public/
  brand/  img/  favicon.svg  og.jpg
```

## Deploy

El proyecto está listo para Vercel:

```bash
vercel --prod
```

`vercel.json` reescribe las rutas del cliente a `index.html`. El repositorio ya está conectado: cada push a `master` genera un deploy automático en producción.

- Producción: https://salad-lovers.vercel.app
- Panel: https://vercel.com/devdreico/salad-lovers

## Notas

- Las fotografías son de **Unsplash** y se usan como referencia visual. Reemplazar por material propio antes de lanzar campañas.
- El “panel de frescura” es una **simulación visual** de trazabilidad, no está conectado a sensores ni a un sistema de inventario.
- No hay analítica ni cookies de terceros instaladas.
- Proyecto base creado para Salad Lovers. Ajustar datos legales y de contacto antes de publicar.
