# MEMORIA del proyecto

Registro de nuestras conversaciones: qué se pidió, qué se decidió y qué queda pendiente.
Las entradas más recientes van arriba.

---

## Contexto general

- **Proyecto:** LANDING PROYECTO
- **Repositorio:** https://github.com/adriapardos-dot/LANDING_PROYECTO (rama `main`; el repo git está en la raíz `LANDING PROYECTO/`, con `Lowely_Scanner/` como subcarpeta)
- **App principal:** `Lowely_Scanner/` (Next.js + shadcn/ui)
- **Idioma de trabajo:** español

---

## Decisiones importantes

<!-- Decisiones que afectan a todo el proyecto (tecnología, diseño, estructura...). -->

- **Marca y concepto:** "Lowely Scanner", web para jóvenes (18-25) y mochileros. Es un **generador de rutas por etapas tipo Camino de Santiago**, NO de destinos/ciudades (el usuario lo pidió explícitamente): pones presupuesto + punto de salida y te genera la ruta circular por etapas (a pie/bici, con tramos opcionales en bus/tren/BlaBlaCar) más larga que puedes pagar. Eslogan: "Dinos cuánto tienes. Te decimos hasta dónde llegas." Tono en tuteo, nada corporativo.
- **Paleta ("Refreshing Summer Fun"):** `#8ECAE6` sky (fondos/hero), `#219EBC` teal (secundario), `#023047` ink (texto, navbar, footer), `#FB8500` orange (CTA), `#FFB703` sun (precios/badges). Extra `#146C85` teal-ink (antes `#1A7F98`, no llegaba a AA sobre `sky/25`) para texto/enlaces sobre blanco (el teal original no llega a contraste AA). Botones naranjas con texto `ink`, no blanco (contraste). Definidos en `Lowely_Scanner/app/globals.css`.
- **Tipografía:** Outfit (títulos, `--font-heading`) + Inter (texto).
- **Tema:** solo claro; se quitó `next-themes` (y Geist Mono) porque la landing no tiene diseño oscuro.
- **Contraste:** texto gris como mínimo `ink/75` sobre blanco y `ink/90` sobre `sky` (`ink/60` y `ink/70` no pasan AA).
- **Rutas circulares:** empiezan y acaban en el punto de salida, así no hay coste de vuelta.
- **Premium:** sección de suscripción (Gratis 3 rutas/mes vs Premium 3,99 €/mes o 29,99 €/año, precios orientativos). "Ver ruta completa" lleva a Premium.
- **Datos:** todo simulado en `Lowely_Scanner/lib/routes.ts` (`generateRoute`, determinista). Para conectar datos reales, sustituir esa función con la misma firma.
- **Acceso (cambiado el 2026-12-10, reto 100/100):** la home y las páginas de confianza son **públicas**; la cuenta se pide **al buscar una ruta** (va a `/acceso?volver=/#buscador`, la búsqueda se guarda en sessionStorage y se lanza sola al volver). `proxy.ts` ya no bloquea: solo sirve Markdown si piden `Accept: text/markdown` y saca de `/acceso` a quien ya tiene la cookie `lowely_session`. Auth **de demostración** en `lib/auth-demo.ts`: usuarios en localStorage con hash SHA-256, sin servidor. No es segura para producción.
- **Proyecto académico:** "Proyecto de DAW · 2026". Reto de clase: PageSpeed 100 en las 4 categorías (móvil y escritorio), Is Agentic 100 y Pingdom A.
- **Contenido compartido:** textos de producto, pasos, retos, FAQ y precios en `lib/content.ts` (los usan los componentes, el Markdown para agentes y el JSON-LD). Datos de la web en `lib/site.ts`.
- **Email de contacto:** `contacto@lowleyscanner.com`, tal cual lo dio el usuario (ojo: "lowley" ≠ marca "Lowely"). Sin dirección postal: no se ha inventado ninguna.

---

## Pendientes

- [ ] Sustituir la auth de demo por una real con backend (Auth.js, Supabase o API propia); ahora la cookie se puede falsificar.
- [ ] "¿Olvidaste tu contraseña?" y login con Google (no implementados).
- [ ] Fotos reales de mochileros/rutas (ahora son degradados con icono).
- [ ] Definir precios reales de Premium y conectar el botón "Hazte Premium" a un pago.
- [ ] Testimonios reales en `components/landing/testimonials.tsx` (ahora tarjetas placeholder). El reto dice "no se aceptan contenidos de relleno": quitar la sección o poner opiniones reales (no inventarlas).
- [ ] Confirmar la ortografía del email (`lowleyscanner` vs `Lowely`) y, si hay, dirección postal para el JSON-LD de Organization.
- [ ] PageSpeed móvil: Performance 98 en Vercel (95 en local; LCP simulado 2,4 s). El suelo es React/Next (~120 KB) + fuentes Inter/Outfit (79 KB): sin JS da 99 y sin fuentes 97. Para 100 haría falta una decisión de diseño (p. ej. Inter → fuente del sistema). Medir de nuevo en PSI tras desplegar (Vercel usa HTTP/2 y puede dar algo mejor).
- [ ] Tras desplegar: repetir PageSpeed (móvil y escritorio), Is Agentic y Pingdom (ubicación en Europa).
- [ ] Redes sociales reales (el footer ahora solo enlaza email y GitHub).
- [ ] Que "Acepto el reto" rellene el buscador con ese presupuesto (ahora solo hace scroll).
- [ ] Revisar la landing en navegador real (móvil y escritorio): solo se ha verificado con build.

---

## Historial de conversaciones

### 2026-12-10 — Reto 100/100: SEO, agentes de IA y rendimiento

- **Pedido:** el enunciado "HOME PAGE · The 100/100 Challenge" + informe de Is Agentic (52/100) + PageSpeed con el error "robots.txt no es válido": mejorarlo todo.
- **Causa del error de robots.txt:** el antiguo `proxy.ts` redirigía *todas* las rutas (también `/robots.txt`) a `/acceso`.
- **Hecho:**
  - Home pública y login al buscar (ver "Decisiones"). Logout vuelve a `/`. `lib/return-path.ts` evita redirecciones abiertas en `?volver=`.
  - Archivos para buscadores y agentes: `app/robots.ts`, `app/sitemap.ts`, `app/llms.txt/route.ts`, `app/opengraph-image.tsx`, `app/icon.svg`, JSON-LD (`components/landing/structured-data.tsx`: Organization, WebSite, WebApplication con ofertas, FAQPage). Metadatos completos en `layout.tsx` (canonical, Open Graph, Twitter, `metadataBase`).
  - Markdown para agentes: con `Accept: text/markdown` cualquier página responde en Markdown (`lib/negotiate.ts`, `lib/markdown.ts`, `app/md/[[...slug]]/route.ts`) con `Vary: Accept`; 404 en Markdown que apunta a `llms.txt` y al sitemap.
  - Páginas de confianza: `/sobre-nosotros`, `/contacto`, `/privacidad` (alias `/about`, `/contact`, `/privacy`), con textos reales del proyecto (`lib/info-pages.ts`). Página 404 propia (`app/not-found.tsx`).
  - Nueva sección "Qué es / Para quién / Qué problema resuelve" (`product-intro.tsx`) que pedía el enunciado.
  - Footer: enlaces reales (páginas nuevas, `/llms.txt`, sitemap, email, GitHub); se quitaron las redes falsas.
  - Accesibilidad: contrastes corregidos en todas las secciones.
  - **Bug móvil:** el carrusel de "Retos" no era `relative` y sus textos `sr-only` ensanchaban la página a 1598 px en móvil (el navegador la alejaba). Corregido.
  - Probado y descartado: `experimental.inlineCss` (duplica el CSS en el HTML) y `content-visibility: auto` (rompe los saltos a anclas del dock y el menú).
  - Tests: `npm test` (6 unitarios) y `BASE_URL=… npm run test:endpoints` (21 contra el servidor).
- **Resultados (local, `next start`):** typecheck, eslint y build OK; 6/6 y 21/21 tests. Lighthouse escritorio 100/100/100/100; móvil 95/100/100/100.
- **Subido a GitHub** (commit `b292c32`, rama `main`, junto con el overlay a 70); Vercel lo desplegó solo. En la web publicada: 21/21 tests de endpoints; Lighthouse móvil 98/100/100/100 (LCP 2,4 s) y escritorio 100/100/100/100.
- **Pendiente:** las decisiones de la lista de pendientes.

### 2026-12-10 — Overlay del acceso en gris oscuro

- **Pedido:** overlay de la imagen de inicio de sesión en `#171717` con opacidad 50; después subida a 70.
- **Hecho:** en `app/acceso/page.tsx` el degradado azul (`ink/80 → ink/65 → teal/60`) pasa a `bg-[#171717]/70`. Build OK. Subido a GitHub con el reto 100/100.

### 2026-12-10 — Subida a GitHub

- **Pedido:** subir el proyecto a https://github.com/adriapardos-dot/LANDING_PROYECTO.
- **Hecho:** repo git creado en la raíz (se eliminó el `.git` vacío de `Lowely_Scanner`, sin commits, para no tener un repo dentro de otro; se borró el `package-lock.json` vacío de la raíz). Añadidos `.gitignore` y `README.md` en la raíz. Commit inicial `d349fe6` (55 archivos, sin node_modules/.next/.env) subido a `main`.
- **Decisiones:** autor de commits configurado solo para este repo como `adriapardos-dot <adriapardos-dot@users.noreply.github.com>` (git no tenía identidad). `MEMORIA.md` y `CLAUDE.md` van incluidos en el repo.
- **Para desplegar en Vercel:** indicar `Lowely_Scanner` como "Root Directory".

### 2026-12-10 — Header y dock se turnan; logo dentro del dock

- **Pedido:** que el header desaparezca al hacer scroll hacia abajo para dar protagonismo al dock, y buscar una forma de seguir enseñando el logo.
- **Hecho:** `hooks/use-dock-visibility.ts` (dock visible = buscador fuera de pantalla y footer aún no visible). El header usa lo mismo al revés: sube y se esconde (`-translate-y-full`, `inert`) cuando aparece el dock. El dock ahora es: **logo** (mochila naranja, vuelve arriba) · separador · 6 secciones · separador · **Cerrar sesión** (como Finder · apps · papelera en el Mac). `dock.tsx` admite enlaces, botones y separadores (`DockEntry`); sección activa en azul cielo para no confundirse con el naranja del logo. En pantallas ≤380 px los iconos bajan a 28 px. Build OK.

### 2026-12-10 — Dock movido abajo, header como antes

- **Pedido:** el header arriba mejor como antes; poner el dock en un sitio donde no estorbe.
- **Hecho:** navbar restaurada (logo · enlaces de texto · "Hola, nombre" + Cerrar sesión · hamburguesa en móvil). Nuevo `components/landing/floating-dock.tsx`: dock fijo abajo en el centro (estilo Mac, crece hacia arriba), oculto mientras se ve el buscador y al llegar al footer (`inert` cuando está oculto). `dock.tsx` admite `placement="top" | "bottom"` y el cristal pasa a `bg-ink/85` para verse sobre fondos claros. Build OK.
- **Decisión:** el header lleva texto; el dock es la navegación mientras se recorre la página (ver entrada siguiente: se turnan).

### 2026-12-10 — Dock en el header

- **Pedido:** poner en el header el Dock de https://cojeev.com/ui/docs/dock/.
- **Problema:** el Dock de cojeev exige instalar todo su sistema de diseño (≈70 archivos, ≈800 KB, con su tema y fuentes propias, y sobrescribe `lib/utils.ts`). El usuario eligió **crear uno propio** inspirado en él. Se deshicieron las dependencias que había añadido el instalador (`motion`, `clsx`, `tailwind-merge`, `@radix-ui/react-scroll-area`); `package.json` quedó como antes.
- **Hecho:** `components/landing/dock.tsx` (iconos que crecen hacia abajo cerca del ratón con caída en coseno, etiqueta bajo el icono al pasar el ratón o enfocar, punto amarillo en la sección visible con IntersectionObserver, sin efecto en táctil ni con "reducir movimiento"). `hooks/use-media-query.ts`. Navbar rehecha: logo · dock (Buscador, Cómo funciona, Retos, Premium, Opiniones, FAQ) · "Hola, nombre" + Cerrar sesión. Se quitó el menú hamburguesa: en móvil el dock cabe en el header (iconos de 32 px, logo solo icono). Build OK.

### 2026-12-10 — Pantalla de acceso centrada con foto de fondo

- **Pedido:** inicio de sesión en el centro de la pantalla, con la imagen WebP de fondo y una capa azul transparente encima.
- **Hecho:** `app/acceso/page.tsx` rehecho: foto a pantalla completa con `next/image` (`fill`, `preload`, `placeholder="blur"`), degradado `ink/80 → ink/65 → teal/60` encima, logo + eslogan en blanco y tarjeta blanca centrada (`max-w-md`) con el formulario. Crédito "Foto: Radis (Pexels)" al pie. Probado: la imagen se sirve sin sesión (proxy no la bloquea). Build OK.
- **Nota:** el usuario dejó solo `imagenes/montaña_inicio.webp` (versión 800×1208; la de 1440 ya no está). En pantallas grandes puede verse algo suave; la capa azul lo disimula.

### 2026-12-10 — Imagen de Pexels optimizada a WebP

- **Pedido:** optimizar y convertir a WebP la imagen de Pexels.
- **Hecho:** `Lowely_Scanner/imagenes/pexels-radis-27769600.jpg` (4,8 MB, 3264×4928, senderistas en camino de montaña) → `ruta-montana-1440.webp` (1440×2174, 406 KB, q68) y `ruta-montana-800.webp` (800×1208, 109 KB, q72), con sharp, sin metadatos EXIF. Por petición del usuario, los WebP están en `Lowely_Scanner/imagenes/` y el JPG original se borró (no estaba en git: no recuperable).
- **Uso:** se usa en `/acceso` importada desde el componente (`import fondo from "@/imagenes/montaña_inicio.webp"`).

### 2026-12-10 — Inicio de sesión / registro obligatorio

- **Pedido:** que los usuarios inicien sesión o se registren al principio, antes de hacer nada.
- **Hecho:** `proxy.ts` (sin sesión → `/acceso`; con sesión, `/acceso` → `/`). Página `app/acceso/page.tsx` (marca a la izquierda, formulario a la derecha; en móvil apilado) con `components/auth/auth-panel.tsx`: pestañas "Crear cuenta" / "Iniciar sesión", validación (nombre, email, contraseña ≥8 con letras y números, repetir, aceptar condiciones), mostrar/ocultar contraseña, foco al primer error. Navbar muestra "Hola, nombre" y "Cerrar sesión". Probado con `next start` + curl: las 4 redirecciones correctas. typecheck, eslint y build OK.
- **Decisiones:** auth simulada en el navegador porque aún no hay backend; se avisa en pantalla con "Modo demo".

### 2026-12-10 — De destinos a generador de rutas + Premium

- **Pedido:** quitar los destinos de ciudades; la idea es un generador de rutas tipo Camino de Santiago. Añadir apartado de suscripción premium.
- **Hecho:** `lib/trips.ts` → `lib/routes.ts` (ruta circular, una etapa por día, km según medio y ritmo, el sobrante se usa en tramos de transporte). Resultado con km totales, lista de etapas (título, km, desnivel, tramo en transporte) y mapa esquemático circular (`route-map.tsx`, `route-result-card.tsx`). Filtros: cómo te mueves, dónde duermes (albergue/camping/hostal/couchsurfing), tipo de ruta, duración, ritmo, solo/grupo, perro, senderos señalizados. Sección "Retos" con rutas en vez de ciudades (`route-challenges.tsx`). Nueva sección `premium.tsx` con selector mensual/anual. Textos de hero, cómo funciona, ventajas, FAQ, navbar y footer adaptados. typecheck, eslint y build OK.
- **Decisiones:** se quitó la opción "sin alojamiento (solo ida)" porque no encaja en rutas circulares; el punto de salida acepta cualquier texto (el datalist solo sugiere); hace falta marcar "a pie" o "en bici".

### 2026-12-10 — Rediseño completo: Lowely Scanner por presupuesto

- **Pedido:** brief completo de UI/UX: nuevo concepto (buscar por presupuesto), nueva paleta y 11 secciones (navbar, hero+buscador, filtros avanzados, cómo funciona, ejemplo de resultado, retos, ventajas, opiniones placeholder, FAQ, CTA final, footer). Responsive, accesible, buscador funcional con validación.
- **Hecho:** se sustituyó la landing anterior (paleta azul/amarilla descartada). Un componente por sección en `components/landing/`; buscador en `components/landing/search/` (`trip-search.tsx` + `advanced-filters.tsx`); motor simulado en `lib/trips.ts` (distancia real por coordenadas, elige el destino más lejano que cabe, el slider de comodidad cambia el transporte preferido). Validación: presupuesto obligatorio > 0, ciudad obligatoria y de la lista, vuelta ≥ ida. Mini mapa SVG en `route-map.tsx`. FAQ con `<details>`. typecheck, eslint y build OK.
- **Decisiones:** React (el proyecto ya era Next.js + Tailwind); autocompletado con `<datalist>` nativo; ciudades de salida limitadas a 12 españolas de ejemplo.
- **Pendiente:** ver lista de pendientes.

### 2026-12-10 — Landing inicial con contenido de relleno

- **Pedido:** landing inspirada en Skyscanner, sin contenido real todavía, con la paleta azul/amarilla.
- **Hecho:** `app/page.tsx` monta las secciones de `components/landing/`: cabecera, hero con buscador (pestañas Vuelos/Hoteles/Coches, campos Desde/A/fechas/viajeros, botón amarillo), accesos rápidos, ofertas destacadas, beneficios, destinos populares, banner de suscripción y footer. Colores añadidos al tema, `lang="es"` y metadatos en `layout.tsx`. `npm run build` OK.
- **Pendiente:** ver la lista de pendientes de arriba.

### 2026-12-10 — Creación del archivo de memoria

- **Pedido:** crear un archivo `MEMORIA.md` para guardar nuestras conversaciones.
- **Hecho:** se creó este archivo y un `CLAUDE.md` en la raíz que lo carga al inicio de cada sesión e indica mantenerlo actualizado.
- **Pendiente:** —

<!--
Plantilla para nuevas entradas (copiar arriba de la última):

### AAAA-MM-DD — Título corto

- **Pedido:** qué se pidió.
- **Hecho:** qué se hizo / archivos tocados.
- **Decisiones:** qué se decidió y por qué.
- **Pendiente:** qué quedó por hacer.
-->
