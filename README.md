# Lowely Scanner

> Dinos cuánto tienes. Te decimos hasta dónde llegas.

Landing de **Lowely Scanner**, un generador de rutas por etapas (estilo Camino de Santiago) para gente joven y mochileros: pones tu presupuesto y tu punto de salida, y te genera la ruta circular más larga que puedes pagar, con el desglose de gastos.

Proyecto de DAW · 2026.

## Qué incluye

- **Acceso obligatorio:** registro e inicio de sesión antes de ver la web (modo demo, ver abajo).
- **Buscador por presupuesto** con validación y filtros avanzados (a pie / bici / bus / tren, alojamiento, tipo de ruta, ritmo…).
- **Resultado** con km totales, etapas, mapa esquemático y desglose de gastos.
- Secciones: cómo funciona, ejemplo, retos, ventajas, **Premium** (mensual/anual), opiniones, FAQ.
- **Dock flotante** estilo Mac que sustituye al header al hacer scroll.
- Responsive (mobile first) y accesible (etiquetas, teclado, contraste, "reducir movimiento").

## Tecnología

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · lucide-react.

## Cómo arrancarlo

```bash
cd Lowely_Scanner
npm install
npm run dev
```

Abre http://localhost:3000 → te llevará a `/acceso` para crear una cuenta.

## Estructura

```
Lowely_Scanner/
├── app/                 # Páginas: / (landing) y /acceso (login/registro)
├── components/landing/  # Una sección por archivo + dock
├── components/auth/     # Formularios de acceso
├── lib/routes.ts        # Generador de rutas (datos simulados)
├── lib/auth-demo.ts     # Autenticación de demostración
├── proxy.ts             # Redirige a /acceso si no hay sesión
└── imagenes/            # Imágenes optimizadas (WebP)
MEMORIA.md               # Registro de decisiones y avances del proyecto
```

## Limitaciones conocidas

- **La autenticación es de demostración:** los usuarios se guardan en el `localStorage` del navegador (contraseña con hash SHA-256) y la sesión es una cookie sin firmar. No es segura para producción; falta un backend real.
- **Las rutas y precios son simulados** (`lib/routes.ts`).
- Fotos de los retos y testimonios son placeholders.

## Créditos

Foto de la pantalla de acceso: Radis en [Pexels](https://www.pexels.com/).
