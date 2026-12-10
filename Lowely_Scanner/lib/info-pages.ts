/**
 * Contenido de las páginas de confianza (Sobre nosotros, Contacto, Privacidad).
 * Lo usan las páginas HTML (app/(info)/...) y su versión Markdown (lib/markdown.ts).
 *
 * La política de privacidad describe lo que hace la web DE VERDAD hoy
 * (autenticación de demostración en el navegador, sin analítica). Si cambia
 * el funcionamiento (backend, pagos, analítica), hay que actualizarla.
 */

import { SITE } from "./site"

export type InfoPage = {
  path: string
  title: string
  description: string
  intro: string
  sections: { heading: string; paragraphs: string[] }[]
}

export const ABOUT: InfoPage = {
  path: "/sobre-nosotros",
  title: "Sobre nosotros",
  description: "Qué es Lowely Scanner, por qué existe y en qué punto está el proyecto.",
  intro:
    "Lowely Scanner nace de una pregunta muy simple que se hace cualquiera que viaja con poco dinero: «con lo que tengo, ¿hasta dónde puedo llegar?». En lugar de elegir un destino y descubrir después que no te lo puedes permitir, aquí empiezas por el presupuesto.",
  sections: [
    {
      heading: "Qué hacemos",
      paragraphs: [
        "Generamos rutas circulares por etapas, al estilo del Camino de Santiago: sales de tu ciudad, recorres cada día un tramo a pie o en bici, duermes en albergues, campings, hostales o couchsurfing y vuelves al punto de partida. Si te sobra presupuesto, añadimos algún tramo en bus, tren o BlaBlaCar para que llegues más lejos.",
        "Cada ruta viene con el desglose completo de gastos (alojamiento, comida y transporte) y con lo que te sobra, para que no haya sorpresas ni billete de vuelta que se te olvide sumar.",
      ],
    },
    {
      heading: "Para quién",
      paragraphs: [
        "Para gente joven, de 18 a 25 años, y para mochileros en general: personas con más ganas que dinero que prefieren caminar, pedalear y conocer pueblos antes que pasar horas comparando precios de vuelos.",
      ],
    },
    {
      heading: "En qué punto estamos",
      paragraphs: [
        "Lowely Scanner es un proyecto académico del ciclo de Desarrollo de Aplicaciones Web (DAW), curso 2026. La web es una primera versión funcional: el generador de rutas y los precios funcionan con datos de ejemplo y el registro de usuarios es de demostración. Nuestro objetivo es conectar datos reales de alojamiento y transporte en las siguientes fases.",
        `El código es público en GitHub: ${SITE.repo}.`,
      ],
    },
  ],
}

export const CONTACT: InfoPage = {
  path: "/contacto",
  title: "Contacto",
  description: "Cómo ponerte en contacto con el equipo de Lowely Scanner.",
  intro:
    "¿Tienes una duda, una idea para una ruta o has encontrado un fallo? Nos encantará leerte. Somos un proyecto pequeño, así que te pedimos un poco de paciencia con las respuestas.",
  sections: [
    {
      heading: "Escríbenos",
      paragraphs: [
        `Email: ${SITE.email}. Es la mejor vía para preguntas sobre el funcionamiento de la web, sugerencias sobre rutas, colaboraciones o cualquier consulta sobre tus datos personales.`,
        "Cuéntanos desde dónde sales, con qué presupuesto y qué tipo de ruta buscabas si tu consulta es sobre un resultado concreto: así podemos revisarlo mejor.",
      ],
    },
    {
      heading: "Fallos y sugerencias técnicas",
      paragraphs: [
        `Si eres desarrollador o has encontrado un error en la web, también puedes abrir una incidencia (issue) en el repositorio público del proyecto: ${SITE.repo}. Incluye qué estabas haciendo, qué esperabas que pasara y qué pasó, y el navegador y dispositivo que usabas.`,
      ],
    },
    {
      heading: "Privacidad",
      paragraphs: [
        "Para cualquier cuestión sobre tus datos (acceso, rectificación o eliminación) escríbenos al email de arriba. En la página de privacidad explicamos qué datos se guardan y dónde.",
      ],
    },
  ],
}

export const PRIVACY: InfoPage = {
  path: "/privacidad",
  title: "Política de privacidad",
  description: "Qué datos usa Lowely Scanner, dónde se guardan y cómo puedes borrarlos.",
  intro:
    "Queremos explicarte de forma clara qué datos usa Lowely Scanner. La versión actual es un proyecto académico y está diseñada para guardar lo mínimo posible: tus datos de cuenta se quedan en tu propio navegador y no se envían a ningún servidor nuestro.",
  sections: [
    {
      heading: "Responsable",
      paragraphs: [
        `Lowely Scanner, proyecto académico del ciclo de Desarrollo de Aplicaciones Web (2026). Contacto para temas de privacidad: ${SITE.email}.`,
      ],
    },
    {
      heading: "Qué datos usamos y dónde se guardan",
      paragraphs: [
        "Cuenta: cuando te registras guardamos tu nombre, tu email y una huella cifrada (hash SHA-256) de tu contraseña, nunca la contraseña en claro. Estos datos se almacenan únicamente en el almacenamiento local (localStorage) de tu navegador, en tu dispositivo.",
        "Sesión: al iniciar sesión se crea una cookie técnica llamada «lowely_session» que dura 30 días y solo sirve para recordar que has entrado. No contiene tu email ni tu contraseña.",
        "Búsquedas: el presupuesto, el punto de salida y los filtros se procesan en tu navegador para generar la ruta. Si te pedimos iniciar sesión a mitad de una búsqueda, la guardamos temporalmente (sessionStorage) para repetirla al volver, y se borra al cerrar la pestaña.",
      ],
    },
    {
      heading: "Lo que no hacemos",
      paragraphs: [
        "No usamos herramientas de analítica, publicidad ni cookies de terceros, no vendemos ni compartimos datos y no hay pagos: el plan Premium todavía no se puede contratar.",
        "La web está alojada en Vercel, que como proveedor de alojamiento procesa datos técnicos de cada visita (como la dirección IP y el navegador) para servir la página y protegerla frente a abusos.",
      ],
    },
    {
      heading: "Tus derechos",
      paragraphs: [
        "Puedes cerrar sesión en cualquier momento desde la web, y borrar tu cuenta y todos tus datos eliminando los datos del sitio en la configuración de tu navegador. Para cualquier solicitud de acceso, rectificación o supresión puedes escribirnos al email de contacto.",
        "Última actualización: 10 de diciembre de 2026.",
      ],
    },
  ],
}

export const INFO_PAGES = [ABOUT, CONTACT, PRIVACY] as const
