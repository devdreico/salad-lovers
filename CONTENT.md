# Contenido y supuestos — v1

Esta primera versión se construyó con supuestos razonables para poder navegar, probar y presentar la marca. **Nada aquí es definitivo**: los datos están centralizados en `src/data/` y se reemplazan sin tocar componentes.

---

## 1. Datos asumidos

| Dato | Valor en el sitio | Archivo |
| --- | --- | --- |
| Ciudad | Bogotá, Colombia | `site.ts` |
| Dirección | Calle 85 # 12-34, Chapinero Alto | `site.ts` |
| WhatsApp | +57 310 555 0123 (ficticio) | `site.ts` |
| Correo / dominio | hola@saladlovers.co / saladlovers.co | `site.ts` |
| Instagram / TikTok | @saladlovers.co / @saladlovers | `site.ts` |
| Horario | L–V 11:00–20:00 · Sáb 11:00–18:00 · Dom cerrado | `site.ts` |
| Zonas | Chapinero, Usaquén, Zona G, Chicó, Cedritos | `site.ts` |
| Domicilio | $6.900 · gratis desde $80.000 · 25–35 min | `site.ts` |
| Métricas | 4.9/5 · 312 reseñas · 12.000 bowls/mes · 8 fincas · desde 2021 | `site.ts` |
| Menú | 12 platos demo con precios y macros aproximados | `menu.ts` |
| Planes | Fresh $129.000 · Balance $239.000 · Oficina $429.000 / semana | `plans.ts` |
| Historia | Hitos 2021–2026 | `pages/Nosotros.tsx` (texto) |
| Equipo | Valentina Ríos, Camilo Torres, Andrea Beltrán (nombres ficticios) | `nosotros.tsx` |
| Reseñas | Tres testimonios de ejemplo | `testimonials.ts` |
| Fotografías | Unsplash, de referencia | `public/img/` |

> El **panel de frescura** y los códigos de lote (`SL-1207`) son una simulación visual de marca. No representan sensores ni datos reales.

---

## 2. Preguntas para el cliente

### Marca y diseño
1. ¿Existe manual de marca? ¿Cuáles son los colores y tipografías oficiales?
2. ¿Hay versión horizontal, monocroma o vectorial del logo (SVG/AI/EPS)? El PNG entregado no sirve para impresión a gran tamaño.
3. ¿El tono debe ser cercano/informal (tuteo) o más técnico/formal (usted)? La v1 usa tuteo colombiano.
4. ¿Se quieren ilustraciones cartoon propias (tomate, aguacate, zanahoria) o se mantienen las de esta versión?

### Oferta y producto
5. ¿Cuál es el menú real, con precios, costos y disponibilidad? ¿Rota por semana o por temporada?
6. ¿Hay tabla nutricional y alérgenos certificados? La v1 usa valores aproximados.
7. ¿Venden productos empacados (aderezos, granolas, jugos) además de platos preparados?
8. ¿Cuáles son los platos estrella y los márgenes? Podemos reorganizar la home alrededor de ellos.

### Operación
9. Dirección(es) reales, horario y zonas de cobertura. ¿Tarifa de domicilio y pedido mínimo?
10. ¿Métodos de pago? (contraentrega, transferencia, pasarela). Hoy el sitio cierra por WhatsApp.
11. ¿Tienen plan semanal? ¿Política de pausa, cancelación y pedidos programados?
12. ¿Capacidad y mínimo para catering/eventos? ¿Quién atiende esos leads?
13. ¿WhatsApp Business normal o API? ¿Quién responde y en qué franja?

### Marketing, legales y técnicos
14. Dominio y correo definitivos. ¿Migramos de `saladlovers.co` a otro?
15. ¿Redes activas y reseñas reales (Google, TripAdvisor, Rappi) que podamos citar?
16. ¿Autorizan analítica (GA4/Meta Pixel) y cookies? Hoy no hay ninguna instalada.
17. Razón social, NIT, política de tratamiento de datos (Ley 1581 de 2018) y términos.
18. ¿Fotografía profesional disponible? Las actuales son de referencia y deben reemplazarse.
19. ¿Se necesita inglés u otro idioma?
20. ¿Integración futura con POS/inventario o solo vitrina + WhatsApp?

---

## 3. Qué incluye esta versión

- 5 páginas + 404, navegación móvil y escritorio.
- Pedido local persistente, checkout por WhatsApp, búsqueda/filtros y formulario validado.
- Dirección de arte: verde/crema, contraste “tech” (mono, lotes, panel de frescura) y decoración cartoon SVG.
- Animaciones GSAP con soporte de `prefers-reduced-motion`.
- Responsive probado en 390 / 768 / 1280 px, sin overflow horizontal.
- SEO por ruta, Open Graph, favicon y build de producción verificado.

---

## 4. Cómo actualizar

1. Editar `src/data/site.ts` (contacto, horarios, zonas).
2. Reemplazar `src/data/menu.ts` y las imágenes en `public/img/`.
3. Ajustar planes en `src/data/plans.ts` y reseñas en `src/data/testimonials.ts`.
4. Cambiar textos de historia/equipo directamente en `src/pages/Nosotros.tsx`.
5. Reemplazar `public/brand/logo.webp` por el logo oficial.
6. Regenerar `public/og.jpg` si cambia el mensaje principal.

---

## 5. Próximo paso sugerido

Validar los 20 puntos anteriores con el cliente y hacer una sesión de contenido + fotografía. Con eso, la v2 puede pasar de demo a sitio de lanzamiento sin cambios de arquitectura.
