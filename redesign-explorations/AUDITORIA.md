# On Repeat — Auditoría visual y de experiencia

**Etapa 5 · Exploración de rediseño**
Fecha: 14 de diciembre de 2026
Alcance: auditoría de lectura sobre el código, los datos reales y el sitio actual. **No se modificó la aplicación.**

---

## 1. Qué se revisó

- `PRODUCT.md` y `DESIGN.md` completos.
- Las 27 rutas de `src/app`, con foco en home, `/videos`, `/magazines`, `/cover`, `/pricing`, `/mapa` y `/social-media`.
- Componentes de marca y secciones: `BrandNav`, `BrandFooter`, `ChapterHead`, `Hero`, `ExperiencePillars`, `HomeMagazinesSection`, `InternHighlightsCarousel`, `SocialMediaSection`, `ConnectCollaborateSection`, `ProductionSteps`, `ProductionStill`, `MagazineFeature`, `Reveal`.
- Datos reales en modo lectura desde Supabase: **11 magazines**, **17 cover images**, **30 videos** de TikTok y **9 captions curadas**.
- Assets locales y remotos: logo, video de concierto, póster, portadas y fotografía de archivo.

## 2. Lo que ya funciona

La base del sistema es sólida y no necesita reemplazo:

- Identidad clara: Cherry, Bone, Ink, Dusty Rose y Butter sostienen una marca reconocible.
- Tipografía con carácter: Anton para titulares, Bodoni Moda para la voz editorial y Archivo para la interfaz.
- Navegación corta y consistente: Inicio, Videos, Magazines, Cover y Producción.
- Componentes editoriales con criterio: `ChapterHead`, numeración, reglas, sellos, pies de foto y superficies de impresión.
- Motion contenido y accesible: reveals una sola vez, transición de ruta sin desplazamiento, reduced-motion respetado.
- Accesibilidad cuidada en lo estructural: skip link, foco visible, objetivos táctiles de 44 px, menú móvil con Escape y bloqueo de foco en modales.
- Los datos reales están bien modelados para magazines, portadas y videos.

## 3. Hallazgos concretos

### 3.1 La home hace dos trabajos y ninguno gana del todo

La home es, a la vez, presentación del medio musical y portafolio de producción. La secuencia actual es:

`Hero → métricas → manifiesto → magazines → videos → playlist → equipo → producción → contacto`

Dos consecuencias:

1. **La prueba de trabajo llega tarde.** Las métricas aparecen antes de que el visitante haya visto el archivo. Se pide confianza antes de mostrar evidencia.
2. **Producción queda al final.** Es la vía comercial principal, pero compite con seis capítulos editoriales. El botón "Hablemos" existe en la navegación, aunque no hay una presencia comercial continua durante el scroll.

**Oportunidad:** probar un orden donde primero se ve el trabajo (videos, magazines, archivo), después la constancia (métricas) y al final la producción. Es lo que hacen las propuestas B y C.

### 3.2 La jerarquía tipográfica se aplana

Anton se usa con escalas parecidas en el hero, los títulos de capítulo y los títulos de página. La diferencia entre "portada" y "sección" depende más del color y del espacio que del tamaño. En móvil, varios titulares compiten al mismo nivel.

**Oportunidad:** reservar una escala para la portada, otra para los capítulos y otra para los nombres de artista; dejar que Bodoni Moda cargue la voz principal en algunas vistas (propuesta C) o que la retícula de periódico ordene la jerarquía (propuesta A).

### 3.3 El color necesita roles más estrictos

La paleta es coherente, pero se usa de forma intercambiable:

- Cherry aparece en enlaces, cifras, sellos y acentos.
- Dusty Rose se usa como superficie y también como acento.
- Butter marca datos, acciones y detalles.

Eso diluye el significado. Además, Cherry sobre Ink tiene contraste bajo para texto pequeño; funciona como acento grande, no como texto de lectura.

**Oportunidad:** fijar roles. Cherry = acción/énfasis; Butter = dato/estado; Dusty = superficie; Ink/Bone = lectura. Las tres propuestas aplican esa regla con distinta intensidad.

### 3.4 El archivo de video no se lee como archivo

`/videos` lista 30 publicaciones, pero solo 9 tienen caption real. Las demás muestran "Video en vivo". No hay miniatura, fecha ni agrupación. La página funciona como un índice de enlaces, no como un archivo visual de cobertura.

**Restricción:** no se pueden inventar captions ni datos que no existen.

**Oportunidad:** hacer visible lo que sí existe: marcar las 9 piezas curadas, usar el video local como pieza destacada, numerar el archivo y dar más peso a la cobertura propia. Las propuestas mantienen los captions reales y marcan las piezas curadas.

### 3.5 "Cover" no se explica solo

La ruta `/cover` y el ítem "Cover" pueden leerse como portadas de discos, portadas de revista o portafolio. En realidad es un archivo visual de fotografía/arte. El título interno ayuda, pero la etiqueta de navegación no.

**Oportunidad:** conservar la ruta y el contenido, pero nombrar la sección como **Archivo visual** en la navegación y en la página. Es un cambio de etiqueta, no de información.

### 3.6 Magazines es el activo editorial más fuerte y está subrepresentado en la home

Las ediciones tienen portada, artista, fecha y descripción larga real. En la home, el rail las muestra pequeñas y compite con tarjetas de video y de equipo. En `/magazines`, el feature + archivo funciona bien.

**Oportunidad:** dar a la edición destacada el espacio de una portada (propuesta A y C) y usar el archivo como rail secundario, no al revés.

### 3.7 El cierre comercial no tiene prueba de producción

`/pricing` explica el proceso, los pasos y las capacidades, pero no hay precios, paquetes, casos, testimonios ni resultados de producción. `PAYMENTS_ENABLED = false` y no hay paquetes activos.

**Restricción:** no inventar testimonios, precios ni casos.

**Oportunidad:** convertir la limitación en claridad: "cada proyecto se define contigo", mostrar el proceso y el criterio, y usar el archivo real como prueba de oficio. Las propuestas no añaden prueba falsa; ordenan mejor la que existe.

### 3.8 Imágenes remotas sin dimensiones

En `/cover` y en las tarjetas de `/magazines` se usan `<img>` con URLs remotas de Supabase sin `width`/`height`. Eso puede producir saltos de layout (CLS) y baja calidad de LCP. La home y otros componentes ya usan `next/image` en varios lugares, así que hay inconsistencia.

**Oportunidad:** unificar el tratamiento de imagen y servir variantes redimensionadas. En los prototipos se usaron assets locales comprimidos para poder comparar sin depender de la red.

### 3.9 Metadatos incompletos en páginas cliente

Hay 11 páginas `"use client"` y solo 2 páginas exportan `metadata`. Las rutas principales comparten el título y la descripción del layout raíz. Para SEO y para compartir en redes, cada archivo (Videos, Magazines, Cover, Producción) merece su propio título y descripción.

**Oportunidad:** mover el contenido dinámico a componentes cliente y dejar las páginas como server components con `metadata`, o generar metadata por ruta. No se implementó en esta etapa.

### 3.10 Dependencias de datos con fallback silencioso

`social_links` y `site_settings` responden 404 en el entorno actual. El código cae en fallbacks, pero el fallback no es visible para quien administra el sitio: se ve como si los datos estuvieran bien.

**Oportunidad:** hacer explícito el estado vacío o el fallback en el panel, no en la interfaz pública. Es una mejora de operación, no de diseño visual.

### 3.11 Texto pequeño y de baja opacidad

Hay etiquetas de 0.56–0.62 rem con tracking amplio y opacidades de 60–70 % sobre Ink o Bone. En escritorio se leen; en móvil y con baja visión, son frágiles. Las propuestas suben el mínimo a ~0.6 rem con opacidades más altas y evitan texto esencial por debajo de 12 px.

## 4. Oportunidades priorizadas

| Prioridad | Oportunidad | Impacto | Esfuerzo |
|---|---|---|---|
| 1 | Reordenar la home: trabajo → constancia → producción | Alto | Medio |
| 2 | Convertir Magazines en la portada editorial de la home | Alto | Bajo |
| 3 | Nombrar "Archivo visual" y mejorar su lectura | Medio | Bajo |
| 4 | Dar estructura al archivo de video (curado, numerado, destacado) | Alto | Medio |
| 5 | Fijar roles de color y subir el mínimo tipográfico | Medio | Bajo |
| 6 | Metadatos por ruta y tratamiento consistente de imágenes | Medio | Medio |
| 7 | Hacer visible el estado de datos/fallbacks en operación | Medio | Bajo |

## 5. Tres direcciones visuales

Las tres conservan la identidad y los datos. Cambian el énfasis, no el contenido.

### A · Edición N.º

La identidad actual llevada a su conclusión impresa: cabecera, dateline, portada, índice y capítulos numerados. Es la propuesta más cercana al sitio de hoy; ordena la home como un periódico y convierte Magazines en la historia de portada.

- **Tono:** editorial, periodístico, táctil.
- **Tipografía:** Anton como masthead, Bodoni para entradillas, Archivo para datos.
- **Riesgo:** puede sentirse más "medio" que "productora" si Producción no tiene una contratapa fuerte.

### B · Registro

On Repeat como registro vivo: campo Ink, hoja de contactos, cifras como señal y un inserto de papel para las ediciones. Es la propuesta más energética y la que mejor expresa la escena y la constancia.

- **Tono:** directo, nocturno, documental.
- **Tipografía:** Anton grande, Archivo para coordenadas y metadatos, Bodoni para las citas.
- **Riesgo:** el campo oscuro y la marquesina pueden cansar si se abusa; hay que mantener el motion al mínimo.

### C · Sala

On Repeat como galería: muros Bone, voz serif, reglas finas, etiquetas de museo y placas asimétricas. Es la propuesta más premium y la que mejor separa el trabajo editorial de la oferta de producción.

- **Tono:** silencioso, curado, espacioso.
- **Tipografía:** Bodoni Moda como voz principal, Anton para el wordmark y las cifras, Archivo para etiquetas.
- **Riesgo:** menos "escena" y menos urgencia; el contenido debe sostener la calma.

## 6. Qué se conserva en las tres propuestas

- Cherry `#AD505B`, Cherry Deep `#9F4651`, Bone `#F4EFE5`, Ink `#29252B`, Dusty Rose `#D98C91`, Butter `#E7C978`, Stone `#D9D5CC`.
- Anton, Bodoni Moda y Archivo.
- Rutas, secciones, navegación y funcionalidades.
- Captions reales, nombres de artistas, fechas, métricas y textos existentes.
- Ausencia de testimonios, precios, casos y paquetes inventados.
- El sitio original permanece intacto: los prototipos viven en `redesign-explorations/`.

## 7. Cómo mirar los prototipos

Abrir `redesign-explorations/index.html` en un servidor local:

```bash
cd redesign-explorations
python3 -m http.server 4173
```

Luego visitar `http://localhost:4173/`.

Cada prototipo comparte el mismo contenido y tiene las mismas páginas: Inicio, Videos, Magazines y Producción. El selector flotante permite saltar entre A, B y C sin perder la página.

## 8. Límites de esta etapa

- No se tocó la app, ni componentes, ni rutas, ni base de datos, ni autenticación, ni integraciones.
- No hay commit, push ni deploy.
- Los prototipos usan una copia local de los datos reales y assets comprimidos; no consultan Supabase en vivo.
- La verificación visual se hizo en Chrome a 1440 y 390 px; no reemplaza una prueba con usuarios ni una auditoría de accesibilidad completa.
- La decisión de dirección y cualquier implementación posterior quedan pendientes de aprobación.
