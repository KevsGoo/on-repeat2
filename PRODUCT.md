# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Dos audiencias de primera clase, con igual rango:

1. **Fans de música en Colombia** — consumen noticias, artículos editoriales, magazines, videos exclusivos de conciertos, referencias musicales y eventos. Llegan desde TikTok/Instagram; el sitio debe hacerlos volver (newsletter, push, playlists, mapa de eventos).
2. **Artistas y marcas** — descubren la producción en `/pricing`, evalúan el trabajo público y contactan directamente por correo o formulario. La oferta se define proyecto a proyecto; no hay paquetes ni checkout público activo. Usan el contenido público como prueba de criterio y calidad.

## Product Purpose

On Repeat es una plataforma colombiana de contenido musical, entretenimiento y cultura urbana. Publica noticias, artículos editoriales, referencias musicales, contenido de redes sociales, lanzamientos, información de artistas y eventos, y videos exclusivos de conciertos.

Su meta declarada: convertirse en una de las principales empresas de contenido musical de Colombia y, posteriormente, expandirse internacionalmente.

Éxito = crecimiento de audiencia en Colombia + un camino de producción activo mediante contacto directo con artistas y marcas. El fan consume; el artista o la marca conversa y contrata a medida.

## Positioning

**Constancia brutal.** La afirmación que una cuenta vecina en Bogotá no puede copiar con verdad: presencia sin pausas en la escena. 95 videos en ~180 días, 1.4M de views (≈7,800/día durante 6 meses), 14.3% de engagement (3× el promedio de TikTok), sin virales comprados. Cuando un artista confía su show a On Repeat, sabe que será cubierto.

## Operating Context

- Escena de conciertos y música urbana de **Bogotá** como base; ambición nacional primero, internacional después.
- Distribución primaria en **TikTok** (@onrepeat.col), con presencia en Instagram, Twitter/X y Spotify; el sitio es la casa de la marca.
- Contenido administrado desde el CMS interno (`/admin`: Setup, Menú, Videos, Cover, Social, Config, Notificaciones, Magazine, Newsletter).
- Eventos sincronizados desde **Tuboleta** (`/api/sync-tuboleta`, `/api/sync-eventos`) y servidos en `/mapa` (Mapbox + Firestore).
- Audiencia activada vía **newsletter (Resend)** y **notificaciones push (Firebase Cloud Messaging)**; PWA instalable.
- Despliegue en **Vercel**; datos en **Supabase**.
- **Stripe permanece en el código** (SDK, `create-payment-intent`, formulario de pago, paquetes y variables de entorno) como infraestructura futura. Los pagos públicos están desactivados con `PAYMENTS_ENABLED = false` y `/checkout` muestra un fallback de contacto.
- Idioma del producto: **español**.

## Capabilities and Constraints

**Restricción fundamental (confirmada por el usuario):** todo trabajo futuro de rediseño debe conservar la totalidad de la información, contenido, funcionalidades, rutas, base de datos, autenticación e integraciones existentes. El objetivo es renovar la experiencia visual, no reconstruir el producto ni perder información.

**Superficie que debe preservarse:**

- Rutas públicas: `/` (home), `/magazines` + `/magazines/[slug]`, `/videos`, `/cover`, `/pricing`, `/checkout`, `/social-media`, `/mapa`, `/privacy-policy`, `/terms`.
- Admin: `/admin` (Setup, Menú, Videos, Cover, Social, Config, Notif, Magazine, Newsletter), `/admin/eventos`, `/admin/notifications`.
- API: `admin-login`, `create-payment-intent`, `save-token`, `send-newsletter`, `send-notification`, `setup-db`, `sync-eventos`, `sync-tuboleta`.
- Datos: Supabase (`magazines`, `magazine_pages`, `cover_images`, `tiktok_videos`, `menu_items`, `social_links`, `site_settings`, `notification_tokens`), Firestore (`eventos`).
- Integraciones: Stripe, Mapbox, Firebase (auth/FCM/storage), Resend, TikTok oEmbed (proxy propio), embeds de Spotify.

**Modelo de producción:**

- La producción audiovisual se trabaja **por contacto directo**: correo `onrepeattco@gmail.com`, formulario de contacto y conversación proyecto a proyecto.
- `/pricing` presenta capacidades, criterio, proceso y canales. No publica precios, paquetes, comparativas ni botones de compra.
- **Starter/Creator/Brand no son paquetes activos.** Su estructura técnica y sus datos permanecen en el repositorio para una posible etapa futura, pero no deben presentarse públicamente como oferta vigente.
- **Pagos:** `PAYMENTS_ENABLED = false`. No eliminar Stripe, credenciales, configuración, endpoints ni código de pago; solo está desactivada la superficie pública.

**Hechos de producto sin decidir:**

- La oferta de producción se define en cada conversación. No hay precios públicos, paquetes activos ni propuesta comercial cerrada que presentar como definitiva.

## Brand Commitments

- Nombre: **On Repeat**; dominio `onrepeat.com.co`; handles `@onrepeat.col` (TikTok, Instagram, Twitter/X); usuario de Spotify "On Repeat".
- Voz leída del contenido existente: pasión por la música, cercanía con la comunidad ("Somos más que fans"), calidad exigida "sin fórmulas, sin atajos".
- Español como idioma de la marca.
- Assets reales: logo oficial en `public/on-repeat-logo.png`; iconos PWA en `public/icon-192.png` / `public/icon-512.png`; `landing_video.mp4`; `/public/videos/`.
- Compromiso de preservación: el rediseño renueva la piel visual, no descarta identidad, contenido ni voz.

## Evidence on Hand

- **Métricas TikTok reales** (en `src/components/sections/experience-pillars.tsx`): 1.4M+ views; 95 videos en <180 días; ~7,800 views/día; 14.3% de engagement; +200K likes; +612 comentarios; +8,255 visitas de perfil; 14,700 views por video en promedio.
- **Assets:** `landing_video.mp4` (raíz), iconos PWA en `public/`, videos en `public/videos/`, logos en Supabase Storage.
- **Contenido vivo en Supabase:** magazines + magazine_pages, tiktok_videos, cover_images, menu_items, social_links, site_settings.
- **Playlist semanal en Spotify** (`open.spotify.com/playlist/0NTACLAKc1JkVPfMBEty9L`) embebida en la home.
- **Contacto real:** `onrepeattco@gmail.com` (sección de producción, formulario y footer).
- **Ausencias que futuros trabajos no deben inventar:** no hay testimonios, casos de estudio, prensa, precios públicos, paquetes activos ni propuesta comercial cerrada en el repo.

## Product Principles

1. **Preservar antes que renovar.** Ningún trabajo visual puede perder rutas, contenido, datos o integraciones; lo existente es piso, no material descartable.
2. **La constancia es la marca.** El producto demuestra su valor con presencia sostenida (contenido nuevo, eventos actualizados, comunidad atendida), no con golpes de suerte.
3. **Dos caminos, igual rango.** Toda decisión sirve por igual al fan que consume y al artista/marca que contacta para producir.
4. **Raíces en Bogotá, ambición nacional.** La identidad parte de la escena local en español; la expansión internacional llega después del liderazgo en Colombia.
5. **Afirmar solo lo demostrable.** Las claims del sitio se respaldan con métricas y contenido real; nada de testimonios, precios o casos inventados.
