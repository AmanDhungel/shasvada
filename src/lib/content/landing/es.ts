/** /es: Spanish, for businesses whose customers come from several countries. */

import type { LocalizedLanding } from "./types";

export const es: LocalizedLanding = {
  code: "es",
  path: "/es",
  ogLocale: "es_ES",
  crumb: "Español",
  title: "Diseño web y chatbots con IA para empresas",
  description:
    "Creamos páginas web en varios idiomas, tiendas online, apps y chatbots con IA para empresas. Primera llamada gratuita y presupuesto cerrado por escrito.",
  h1: "Diseño web y chatbots con IA para tu empresa",
  lead: "Creamos páginas web, tiendas online, apps y asistentes con IA. Hablas directamente con las personas que hacen el trabajo y recibes un presupuesto cerrado por escrito antes de empezar.",
  languageNote: "Por ahora trabajamos en inglés: las llamadas, los mensajes y los presupuestos son en ese idioma.",
  whatsappText: "Hi Shasvada, I found your Spanish page and I'd like to talk about a project.",
  updated: "2026-12-25",
  buttons: { book: "Reserva una llamada gratuita de 30 minutos", whatsapp: "Escríbenos por WhatsApp" },
  audience: {
    heading: "¿Tienes clientes de varios países?",
    text: "Si tienes un hotel, una agencia de viajes o una tienda, quizá parte de tus clientes no habla español. Una web en varios idiomas puede responder a sus dudas antes de que te escriban.",
    example: {
      slug: "trekavdnepal",
      title: "Trekavdnepal, Katmandú",
      desc: "Una web en ocho idiomas, español incluido, para una empresa de trekking. Un cuestionario de tres preguntas recomienda la ruta y un asistente con IA pasa la conversación al equipo.",
    },
  },
  services: {
    heading: "Qué podemos hacer por tu negocio",
    items: [
      {
        title: "Páginas web y tiendas online",
        desc: "Rápidas en el móvil, fáciles de usar y preparadas para que Google las lea bien.",
      },
      {
        title: "Chatbots con IA",
        desc: "Responden a las preguntas frecuentes con tu propia información, recogen los datos del cliente y pasan la conversación a tu equipo.",
      },
      { title: "Reservas y pagos", desc: "Reservas online, venta de entradas y pagos con Stripe." },
      {
        title: "Apps a medida",
        desc: "Aplicaciones para Android y iPhone, con un prototipo que puedes probar antes del desarrollo.",
      },
      {
        title: "Alojamiento y mantenimiento",
        desc: "Copias de seguridad, seguridad y cambios después del lanzamiento.",
      },
    ],
  },
  work: {
    heading: "Otros proyectos",
    items: [
      { slug: "flyoura", desc: "Buscador de vuelos que compara tarifas y muestra las condiciones antes de reservar." },
      {
        slug: "whats-happening-australia",
        desc: "Plataforma de eventos con reservas, venta de entradas y control de acceso con código QR.",
      },
      { slug: "maa-kali-hardware", desc: "Tienda online con más de 12.000 productos." },
    ],
    readMore: "Ver el proyecto (en inglés)",
    seeAll: "Ver todos los proyectos (en inglés)",
  },
  process: {
    heading: "Cómo trabajamos a distancia",
    intro:
      "Estamos en Bhaktapur, Nepal. Tu mañana es nuestra tarde: en invierno, cuando en Madrid son las 9:15, aquí son las 14:00.",
    steps: [
      { title: "Hablamos", desc: "Una llamada gratuita de 30 minutos sobre tu negocio y lo que necesitas." },
      { title: "Planificamos", desc: "Ves el plan, las pantallas, los plazos y el precio antes de empezar." },
      { title: "Desarrollamos", desc: "Te mantenemos al día durante todo el proyecto." },
      { title: "Publicamos y mantenemos", desc: "Ponemos la web en marcha, la alojamos y la seguimos mejorando." },
    ],
  },
  faqs: {
    heading: "Preguntas frecuentes",
    items: [
      {
        q: "¿Cuánto cuesta una página web o un chatbot?",
        a: "Depende de lo que necesites. Después de la llamada gratuita recibes un presupuesto cerrado por escrito, con el plan y los plazos. No se cobra nada hasta que lo aceptes.",
      },
      {
        q: "¿Puede equivocarse el chatbot?",
        a: "Lo limitamos a tu propia información. Avisa de que una persona confirma lo importante y pasa a tu equipo las preguntas que no sabe responder.",
      },
      {
        q: "¿Se puede trabajar en español?",
        a: "Por ahora, las llamadas, los mensajes y los presupuestos son en inglés.",
      },
      {
        q: "¿Pueden encargarse de una web que ya existe?",
        a: "Normalmente, sí. Primero la revisamos y te decimos qué hay que arreglar.",
      },
    ],
  },
  closing: {
    heading: "Cuéntanos qué necesitas",
    text: "Reserva una llamada gratuita de 30 minutos y recibe después un presupuesto cerrado por escrito.",
  },
  ui: {
    home: "Inicio",
    services: "Servicios (en inglés)",
    work: "Proyectos (en inglés)",
    contact: "Contacto",
    bookShort: "Reserva una llamada gratuita",
    menu: "Menú",
    close: "Cerrar",
    languages: "Idioma",
    mainNav: "Principal",
    updated: "Actualizado",
    tagline: "IA, software, diseño y marketing desde Bhaktapur, en el valle de Katmandú, Nepal.",
    form: {
      heading: "Envíanos un mensaje",
      name: "Tu nombre",
      contact: "Correo electrónico o número de WhatsApp",
      business: "Nombre de la empresa (opcional)",
      message: "¿Qué necesitas?",
      send: "Enviar",
      sending: "Enviando…",
      whatsapp: "Escríbenos por WhatsApp",
      needName: "Escribe tu nombre.",
      needContact: "Escribe un correo o un número de WhatsApp.",
      needMessage: "Cuéntanos qué necesitas.",
      consent: "Al enviar este mensaje, aceptas que usemos estos datos para responderte.",
      privacy: "Política de privacidad (en inglés)",
      sent: "Gracias. Te responderemos en inglés, normalmente en un día laborable.",
      failed: "No hemos podido enviar el mensaje. Escríbenos por WhatsApp.",
    },
  },
};
