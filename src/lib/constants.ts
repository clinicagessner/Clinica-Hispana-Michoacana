import type {
  NavLink,
  Promotion,
  Service,
  ServiceCategory,
} from "@/types";

// Normaliza la URL del sitio: añade https:// si falta el esquema y quita la
// barra final. Evita que un valor mal puesto en la env (p. ej.
// "clinicamedicamichoacana.com" sin https) rompa `new URL()` en el build.
function normalizeBaseUrl(raw: string): string {
  const trimmed = raw.trim();
  const withScheme = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;
  return withScheme.replace(/\/+$/, "");
}

const SITE_URL = normalizeBaseUrl(
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.clinicamedicamichoacana.com",
);

export const SITE_CONFIG = {
  name: "Clínica Hispana Nueva Salud Michoacana",
  shortName: "Nueva Salud Michoacana",
  tagline: "Atención médica 100% en español en Pasadena, TX",
  taglineEn: "Healthcare 100% in Spanish in Pasadena, TX",
  description:
    "Clínica hispana en Spencer Hwy, Pasadena, TX: consulta, laboratorio y trámites en una sola visita, los siete días de la semana. Sin cita, sin seguro y todo en español, a minutos de Deer Park, South Houston y La Porte.",
  descriptionEn:
    "Hispanic clinic on Spencer Hwy, Pasadena, TX: visit, lab work and paperwork in a single stop, seven days a week. Walk-in, no insurance, all in Spanish, minutes from Deer Park, South Houston and La Porte.",
  baseUrl: SITE_URL,
  locale: "es-MX",
  // Nombre exacto de la ficha de Google (va como alternateName en el schema).
  gbpName: "Clínica Hispana Nueva Salud Michoacana",
  // Fecha de apertura declarada en la ficha: solo el año, el 1-ene es relleno.
  foundingYear: "2010",
  logoUrl: "/logo-nueva-salud.webp",
  ogImage: "/images/og/og-default.png",
} as const;

export const CONTACT_INFO = {
  address: "6500 Spencer Hwy Ste 180",
  city: "Pasadena",
  state: "TX",
  zip: "77505",
  phone: "+18326177439",
  phoneFormatted: "+1 (832) 617-7439",
  phoneDisplay: "(832) 617-7439",
  // WhatsApp — número EXCLUSIVO para chat. Nunca usarlo en tel:, NAP ni
  // schema: el teléfono de llamadas sigue siendo `phone` (CallRail hace swap
  // solo sobre ese). No derivar este enlace de `phone`: son números distintos.
  // Es el WhatsApp de la ficha de Google (confirmado 2026-09-22) y lo comparten
  // otras clínicas Nueva Salud: por eso `whatsappMessage` nombra clínica y calle.
  whatsapp: "18328314016", // E.164 sin "+", listo para wa.me
  whatsappDisplay: "(832) 831-4016",
  email: "clinicanuevasaludmichuacana@gmail.com",
  hours: "Lunes a Sábado: 9:00 AM - 9:00 PM · Domingo: 9:00 AM - 7:00 PM",
  hoursEn: "Monday to Saturday: 9:00 AM - 9:00 PM · Sunday: 9:00 AM - 7:00 PM",
  hoursWeekday: "Lunes a Viernes: 9:00 AM - 9:00 PM",
  hoursWeekend: "Sábado: 9:00 AM - 9:00 PM · Domingo: 9:00 AM - 7:00 PM",
  hoursWeekendEn: "Sat: 9:00 AM - 9:00 PM · Sun: 9:00 AM - 7:00 PM",
  // Coordenadas aproximadas del plus code MV76+MG (Pasadena). TODO(verificar
  // contra el Place real con Text Search a Places API New antes de producción).
  coordinates: { lat: 29.6641, lng: -95.1385 },
  // Place ID real verificado con Text Search a Places API (New): coincide en
  // nombre, dirección y rating (4.8/249) con el Google Business Profile.
  googlePlaceId: "ChIJOa_WwTWfQIYRXsupNvjnet0",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=6500+Spencer+Hwy+Ste+180%2C+Pasadena%2C+TX+77505&query_place_id=ChIJOa_WwTWfQIYRXsupNvjnet0",
  // Enlace directo al cuadro de "escribir reseña" de Google (Place ID real).
  googleReviewUrl:
    "https://search.google.com/local/writereview?placeid=ChIJOa_WwTWfQIYRXsupNvjnet0",
  googleMapsEmbed:
    "https://maps.google.com/maps?q=6500+Spencer+Hwy+Ste+180,+Pasadena,+TX+77505&t=m&z=16&ie=UTF8&iwloc=&output=embed",
} as const;

// Horario estructurado para JSON-LD (openingHoursSpecification).
// Última revisión de contenido de las páginas de servicio (lastmod del sitemap).
// Se toca en el mismo commit que cambia el texto de los servicios.
export const SERVICES_LAST_REVIEWED = "2026-09-22";

// Zonas que atiende la clínica. La ficha solo declara Pasadena; el resto sale
// de la descripción de la ficha, que las nombra una a una.
export const AREAS_SERVED = [
  "Pasadena",
  "Deer Park",
  "La Porte",
  "South Houston",
  "Houston",
] as const;

export const OPENING_HOURS = [
  { day: "Monday", opens: "09:00", closes: "21:00" },
  { day: "Tuesday", opens: "09:00", closes: "21:00" },
  { day: "Wednesday", opens: "09:00", closes: "21:00" },
  { day: "Thursday", opens: "09:00", closes: "21:00" },
  { day: "Friday", opens: "09:00", closes: "21:00" },
  { day: "Saturday", opens: "09:00", closes: "21:00" },
  { day: "Sunday", opens: "09:00", closes: "19:00" },
] as const;

// Perfiles confirmados por el cliente. (El footer oculta cualquiera que quede
// vacío.) El handle de Facebook es "buenavida" a propósito, según el cliente.
export const SOCIAL_LINKS = {
  facebook: "https://www.facebook.com/clinicabuenavidapasadenatx",
  instagram: "https://www.instagram.com/clinicanuevasaludmichoacana/",
  youtube: "https://www.youtube.com/@NuevaSaludMichoacana",
  x: "https://x.com/NSMichoacana",
  tiktok: "https://www.tiktok.com/@clinicahnsmichoacana",
  pinterest: "https://www.pinterest.com/nuevasaludmichoacana/",
  nextdoor: "https://nextdoor.com/page/clinica-hispana-nueva-salud-michoacana-pasadena-tx-y66vau/",
  yelp: "https://www.yelp.com/biz/cl%C3%ADnica-hispana-nueva-salud-michoacana-pasadena-3",
} as const;

// Fallback de build para rating/reseñas (comprobado con Places API el
// 2026-09-22: 4.8 · 288). La data en vivo la trae getGooglePlaceData() cuando hay
// GOOGLE_PLACES_API_KEY + GOOGLE_PLACE_ID.
export const GOOGLE_REVIEWS_DATA = {
  averageRating: 4.8,
  totalReviews: 288,
} as const;

// Promociones de la clínica (flyers en /images/promotions/<slug>.webp).
// Misma fuente para el carrusel de la home y la página /promociones.
// Copy factual (sin claims médicos exagerados) para compliance de Google Ads salud.
const ALL_PROMOTIONS: Promotion[] = [
  {
    slug: "chequeos-buen-ano",
    title: "Chequeos en Familia: 2 por $179",
    titleEn: "Family Checkups: 2 for $179",
    price: "$179",
    blurb:
      "En Spencer Hwy celebramos el año nuevo con chequeos para dos adultos a $179 entre ambos; a cada uno le hacemos consulta y exámenes de orina y sangre. Quien venga por su cuenta puede tomar Mujer al Día en $149 u Hombre al Día en $99. Escríbanos «SALUD» por WhatsApp. Hasta el 15 de enero de 2027, solo adultos y según los cupos que queden.",
    blurbEn:
      "On Spencer Hwy we're welcoming the new year with checkups for two adults at $179 for both; each person gets a visit plus urine and blood tests. If you come on your own, take Women's Checkup at $149 or Men's Checkup at $99. Message \"SALUD\" on WhatsApp. Until January 15, 2027, adults only and based on remaining slots.",
    includes: [
      "En familia, 2 adultos por $179: consulta y análisis de sangre y orina para cada uno",
      "Mujer al Día $149: consulta, análisis de sangre y orina; Papanicolaou si está indicado",
      "Hombre al Día $99: consulta y análisis de sangre y orina",
      "Válido hasta el 15 de enero de 2027",
    ],
    includesEn: [
      "Family, 2 adults for $179: consultation plus blood and urine tests for each",
      "Women's Checkup $149: consultation, blood and urine tests; Pap smear when indicated",
      "Men's Checkup $99: consultation plus blood and urine tests",
      "Valid through January 15, 2027",
    ],
    alt: "Promoción de año nuevo en Clínica Hispana Nueva Salud Michoacana: 2 chequeos en familia por $179, Mujer al Día $149 y Hombre al Día $99, con consulta y análisis de sangre y orina",
    altEn: "New Year promotion at Clínica Hispana Nueva Salud Michoacana: 2 family checkups for $179, Women's Checkup $149 and Men's Checkup $99, with consultation plus blood and urine tests",
    validUntil: "2027-01-15",
    whatsapp: {
      number: "18328314016",
      text: "SALUD",
      label: "Escríbenos «SALUD» por WhatsApp",
      labelEn: "Message us \"SALUD\" on WhatsApp",
    },
  },
  {
    slug: "chequeo-general-completo",
    title: "Chequeo General Completo",
    titleEn: "Complete General Checkup",
    price: "$99",
    blurb:
      "Cuídate hoy, vive mejor mañana. Chequeo general completo con consulta médica gratis por solo $99 (valor regular $250). Resultados rápidos y atención personalizada en español.",
    blurbEn:
      "Take care of yourself today, live better tomorrow. Complete general checkup with a free medical consultation for only $99 (regular value $250). Fast results and personalized care in Spanish.",
    includes: [
      "Examen general de sangre",
      "A1C (hemoglobina glicosilada)",
      "Examen general de orina",
      "Consulta médica gratis",
    ],
    includesEn: [
      "Complete blood panel",
      "A1C (glycated hemoglobin)",
      "Complete urine test",
      "Free medical consultation",
    ],
    alt: "Promoción Chequeo General Completo por $99 con consulta médica gratis en Clínica Hispana Nueva Salud Michoacana, Pasadena, TX",
    altEn:
      "Complete General Checkup promotion for $99 with a free medical consultation at Clínica Hispana Nueva Salud Michoacana, Pasadena, TX",
  },
  {
    slug: "salud-intima-femenina",
    title: "Salud Íntima Femenina",
    titleEn: "Women's Intimate Health",
    price: "$69",
    blurb:
      "¿Picazón, flujo o mal olor? No lo ignores: pueden ser señales de una infección. Te atendemos con privacidad y en español, con consulta médica incluida.",
    blurbEn:
      "Itching, discharge or odor? Don't ignore it: these can be signs of an infection. We care for you privately and in Spanish, with a medical consultation included.",
    includes: ["Cultivo íntimo", "Consulta médica", "Examen de orina gratis"],
    includesEn: [
      "Intimate culture",
      "Medical consultation",
      "Free urine test",
    ],
    alt: "Promoción Salud Íntima Femenina por $69 en Clínica Hispana Nueva Salud Michoacana, Pasadena, TX",
    altEn:
      "Women's Intimate Health promotion for $69 at Clínica Hispana Nueva Salud Michoacana, Pasadena, TX",
  },
  {
    slug: "perfil-hormonal-hombres",
    title: "Perfil Hormonal para Hombres",
    titleEn: "Men's Hormone Panel",
    price: "$200",
    blurb:
      "Evalúa tu salud hormonal masculina: fatiga, pérdida de masa muscular, baja libido, problemas de sueño y más, con resultados confiables y atención profesional.",
    blurbEn:
      "Evaluate your male hormonal health: fatigue, muscle loss, low libido, sleep problems and more, with reliable results and professional care.",
    includes: [
      "Perfil hormonal masculino completo",
      "Resultados precisos y confiables",
      "Atención profesional",
    ],
    includesEn: [
      "Complete male hormone panel",
      "Precise, reliable results",
      "Professional care",
    ],
    alt: "Promoción Perfil Hormonal Masculino por $200 en Clínica Hispana Nueva Salud Michoacana, Pasadena, TX",
    altEn:
      "Men's Hormone Panel promotion for $200 at Clínica Hispana Nueva Salud Michoacana, Pasadena, TX",
  },
  {
    slug: "general-sangre-vitamina-b12",
    title: "Inyección de Vitamina B12 + General de Sangre",
    titleEn: "Vitamin B12 Injection + Blood Panel",
    price: "$99",
    blurb:
      "Inyección de vitamina B12 más examen general de sangre por $99. Ideal si tienes cansancio, hormigueo o poca energía: medimos tu nivel y aplicamos la inyección el mismo día.",
    blurbEn:
      "Vitamin B12 injection plus a complete blood panel for $99. Ideal if you feel tired, have tingling or low energy: we check your level and give the shot the same day.",
    includes: [
      "Examen general de sangre",
      "Inyección de Vitamina B12",
      "Más energía y bienestar",
    ],
    includesEn: [
      "Complete blood panel",
      "Vitamin B12 injection",
      "More energy and wellbeing",
    ],
    alt: "Promoción especial General de Sangre más inyección de Vitamina B12 por $99 en Clínica Hispana Nueva Salud Michoacana, Pasadena, TX",
    altEn:
      "Special promotion: complete blood panel plus a Vitamin B12 injection for $99 at Clínica Hispana Nueva Salud Michoacana, Pasadena, TX",
  },
  {
    slug: "examen-testosterona",
    title: "Examen de Testosterona",
    titleEn: "Testosterone Test",
    price: "$79",
    blurb:
      "¿Cansado, con menos energía o menos deseo sexual? Revisa tu testosterona: examen de testosterona más examen de orina, con consulta médica gratis, por solo $79 (precio regular $220).",
    blurbEn:
      "Tired, low on energy or with less sexual desire? Check your testosterone: testosterone test plus a urine test, with a free medical consultation, for only $79 (regular price $220).",
    includes: [
      "Examen de testosterona",
      "Examen de orina",
      "Consulta médica gratis",
    ],
    includesEn: [
      "Testosterone test",
      "Urine test",
      "Free medical consultation",
    ],
    alt: "Promoción Examen de Testosterona por $79 con examen de orina y consulta médica gratis en Clínica Hispana Nueva Salud Michoacana, Pasadena, TX",
    altEn:
      "Testosterone Test promotion for $79 with a urine test and free medical consultation at Clínica Hispana Nueva Salud Michoacana, Pasadena, TX",
  },
  {
    slug: "chequeo-completo-mujer",
    title: "Chequeo Completo de la Mujer",
    titleEn: "Complete Women's Checkup",
    price: "$179",
    blurb:
      "Tres estudios de salud femenina en una sola visita: ultrasonido pélvico, papanicolaou y examen de orina, con la consulta médica incluida. $179 en total, en vez de los $300 que suman por separado.",
    blurbEn:
      "Three women's health studies in a single visit: pelvic ultrasound, Pap smear and urine test, with the medical consultation included. $179 in total, instead of the $300 they add up to separately.",
    includes: [
      "Ultrasonido pélvico",
      "Papanicolaou",
      "Examen de orina",
      "Consulta médica gratis",
    ],
    includesEn: [
      "Pelvic ultrasound",
      "Pap smear",
      "Urine test",
      "Free medical consultation",
    ],
    alt: "Promoción Chequeo Completo de la Mujer por $179 con ultrasonido pélvico, papanicolaou y consulta médica gratis en Clínica Hispana Nueva Salud Michoacana, Pasadena, TX",
    altEn:
      "Complete Women's Checkup promotion for $179 with a pelvic ultrasound, Pap smear and free medical consultation at Clínica Hispana Nueva Salud Michoacana, Pasadena, TX",
  },
];

// Las promos con fecha de fin dejan de salir al día siguiente (hora de Houston), en el próximo build.
const HOY_HOUSTON = new Date().toLocaleDateString("en-CA", { timeZone: "America/Chicago" });
export const PROMOTIONS: Promotion[] = ALL_PROMOTIONS.filter((p) => !p.validUntil || p.validUntil >= HOY_HOUSTON);

// Navbar (header): sin "Sin cita".
export const NAV_LINKS: NavLink[] = [
  { key: "services", href: "/services" },
  { key: "promociones", href: "/promociones" },
  { key: "blog", href: "/blog" },
  { key: "contact", href: "/#contacto" },
];

// Footer: incluye "Sin cita" (walk-in).
export const FOOTER_NAV_LINKS: NavLink[] = [
  { key: "services", href: "/services" },
  { key: "promociones", href: "/promociones" },
  { key: "blog", href: "/blog" },
  { key: "walkIn", href: "/walk-in" },
  { key: "contact", href: "/#contacto" },
];

/**
 * Bloque de definición de entidad para la home (§B1). 130-170 palabras, solo
 * hechos verificables y sin publicidad: es el párrafo que las IAs citan
 * literalmente al responder "qué clínica hispana hay en Pasadena". El mismo
 * texto, recortado a 750 caracteres, sirve de descripción del perfil de Google.
 */
export const ENTITY_BLOCK = {
  title: "¿Qué es Clínica Hispana Nueva Salud Michoacana?",
  titleEn: "What is Clínica Hispana Nueva Salud Michoacana?",
  body: `Clínica Hispana Nueva Salud Michoacana es una clínica médica de atención sin cita en 6500 Spencer Hwy Ste 180, Pasadena, TX 77505, junto a la autopista 225 y a pocos minutos de Deer Park, South Houston y La Porte. Abre de lunes a sábado de 9:00 AM a 9:00 PM y el domingo de 9:00 AM a 7:00 PM. Todo el personal atiende en español, y también en inglés.

No se necesita cita ni seguro médico: se paga por visita, en efectivo o con tarjeta, y el precio se puede preguntar antes de empezar. La clínica tiene laboratorio propio, así que la consulta, los análisis y los trámites se resuelven en una sola visita. Ofrece medicina general, control de diabetes, presión y colesterol, salud de la mujer y del hombre, pruebas de laboratorio, ultrasonido, electrocardiograma, vacunas, curaciones y cirugías menores, examen físico DOT para licencia CDL y examen médico de inmigración I-693 con médico autorizado por USCIS. Teléfono: (832) 617-7439. WhatsApp: (832) 831-4016.`,
  bodyEn: `Clínica Hispana Nueva Salud Michoacana is a walk-in medical clinic at 6500 Spencer Hwy Ste 180, Pasadena, TX 77505, just off Highway 225 and minutes from Deer Park, South Houston and La Porte. It is open Monday to Saturday from 9:00 AM to 9:00 PM and Sunday from 9:00 AM to 7:00 PM. The entire staff speaks Spanish, and English as well.

No appointment and no insurance are required: you pay per visit, in cash or by card, and you can ask the price before anything starts. The clinic has its own lab, so the visit, the tests and the paperwork are handled in a single stop. Services include general medicine, diabetes, blood pressure and cholesterol management, women's and men's health, lab testing, ultrasound, electrocardiogram, vaccines, wound care and minor surgery, DOT physicals for a CDL license, and the I-693 immigration medical exam with a USCIS-authorized physician. Phone: (832) 617-7439. WhatsApp: (832) 831-4016.`,
} as const;

export const SERVICE_CATEGORIES: {
  value: ServiceCategory;
  label: string;
  labelEn: string;
}[] = [
  { value: "medicina-general", label: "Medicina general", labelEn: "General medicine" },
  { value: "salud-mujer", label: "Salud de la mujer", labelEn: "Women's health" },
  { value: "examenes", label: "Exámenes y certificados", labelEn: "Exams & certificates" },
  { value: "laboratorio", label: "Laboratorio y pruebas", labelEn: "Lab & testing" },
  { value: "tratamientos", label: "Tratamientos", labelEn: "Treatments" },
];

// Bloques de copy reutilizados (marca Nueva Salud Michoacana + Pasadena).
// TODO(cliente): confirmar barrios/comunidades reales que sirve la clínica
// desde 77505 (zona SE de Pasadena, junto a Deer Park).
const WHY_ES = `## ¿Por qué atenderte en la Michoacana?

Estamos sobre Spencer Hwy, en el 6500 Ste 180, a un lado de la 225 y a pocos minutos de Deer Park, South Houston y La Porte. Abrimos los siete días: de lunes a sábado de 9 AM a 9 PM y el domingo de 9 AM a 7 PM, así que puedes venir después del trabajo o el fin de semana sin pedir permiso en tu empleo. No hace falta cita ni seguro médico. Todo el personal habla español, el estacionamiento es gratuito y la entrada es accesible en silla de ruedas.`;

const WHY_EN = `## Why come to La Michoacana?

We are on Spencer Hwy, at 6500 Ste 180, just off Highway 225 and minutes from Deer Park, South Houston and La Porte. We open seven days a week: Monday to Saturday from 9 AM to 9 PM and Sunday from 9 AM to 7 PM, so you can come after work or on the weekend without taking time off. Just walk in, with or without insurance. Everyone on our team speaks Spanish, the parking lot costs nothing and the entrance works for wheelchairs.`;

const PAYMENT_ES = `## Cómo se paga

Aquí se paga por visita, sin seguro de por medio. Aceptamos efectivo, tarjeta de débito, tarjeta de crédito (Visa, Mastercard, American Express y Discover) y pagos con el teléfono. No aceptamos cheques. Pregunta el precio de tu servicio al llegar o por teléfono: te lo decimos antes de empezar, para que sepas cuánto vas a pagar.`;

const PAYMENT_EN = `## How payment works

You pay per visit, with no insurance involved. We take cash, debit cards, credit cards (Visa, Mastercard, American Express and Discover) and phone payments. We do not take checks. Ask about the price of your service when you arrive or over the phone: we tell you before we start, so you know what you are paying.`;

const AREAS_ES = `## De dónde llegan nuestros pacientes

La mayoría vive en Pasadena, en los códigos 77505, 77504, 77506 y 77503. También atendemos a familias que llegan desde Deer Park, South Houston, La Porte, Pearland y el resto del área de Houston. Si trabajas en los complejos industriales de la 225 o del Ship Channel, te queda de camino a casa.`;

const AREAS_EN = `## Where our patients come from

Most live in Pasadena, in ZIP codes 77505, 77504, 77506 and 77503. We also see families from Deer Park, South Houston, La Porte, Pearland and the rest of the Houston area. If you work at the industrial plants along Highway 225 or the Ship Channel, we are on your way home.`;


export const SERVICES: Service[] = [
  {
    slug: "condiciones-cronicas",
    order: 1,
    category: "medicina-general",
    icon: "Activity",
    title: "Control de Diabetes, Hipertensión y Colesterol",
    titleEn: "Diabetes, Hypertension & Cholesterol Care",
    shortDescription:
      "Control de diabetes, hipertensión y dislipidemias en Spencer Hwy, Pasadena. Laboratorio y seguimiento. Solo llega; no ocupas cita.",
    shortDescriptionEn:
      "Diabetes, hypertension and dyslipidemia management on Spencer Hwy, Pasadena. Lab work and follow-up. Just show up; no appointment necessary.",
    description:
      "Control de diabetes, hipertensión y dislipidemias en Spencer Hwy, Pasadena. Laboratorio y seguimiento. Solo llega; no ocupas cita.",
    descriptionEn:
      "Diabetes, hypertension and dyslipidemia management on Spencer Hwy, Pasadena. Lab work and follow-up. Just show up; no appointment necessary.",
    keywords: [
      "control de diabetes pasadena",
      "doctor diabetes español pasadena",
      "control de presion alta pasadena",
      "colesterol alto tratamiento pasadena",
    ],
    keywordsEn: [
      "diabetes management pasadena",
      "high blood pressure doctor pasadena",
      "cholesterol management pasadena",
      "chronic disease clinic pasadena",
    ],
    features: [
      "Diagnóstico y monitoreo de laboratorio",
      "Control de glucosa, presión y colesterol",
      "Ajuste de medicamentos",
      "Plan de alimentación y hábitos",
    ],
    featuresEn: [
      "Diagnosis and lab monitoring",
      "Glucose, blood pressure and cholesterol control",
      "Medication adjustment",
      "Nutrition and lifestyle plan",
    ],
    longDescription: `La diabetes, la presión alta y el colesterol elevado no duelen: por eso se descuidan hasta que hacen daño. El control consiste en medir, ajustar y volver a medir, y eso es lo que hacemos aquí, con laboratorio propio y en español.

## ¿Cada cuánto hay que revisarse?

Con diabetes, la hemoglobina glicosilada (A1C) se revisa cada tres meses mientras no esté en meta, y dos veces al año cuando ya lo está. La presión, en cada visita. El colesterol, una o dos veces al año según tu riesgo y si tomas medicamento.

## ¿Qué incluye el seguimiento?

Laboratorio (A1C, glucosa, perfil de lípidos, función de riñón), revisión de presión y peso, repaso de tus medicamentos y de cómo los estás tomando de verdad, y ajuste de dosis. También revisión de pies si tienes diabetes, que es donde empiezan los problemas serios.

## ¿Puedo dejar el medicamento si me siento bien?

Sentirse bien es justo lo que buscan el medicamento y los cambios de hábito: dejarlo hace que la presión y el azúcar suban otra vez, casi siempre sin avisar. Si algo te molesta (mareo, tos, hinchazón), dilo y se cambia el esquema. No lo suspendas por tu cuenta.

## ¿Qué puedo esperar de la primera visita?

Una consulta con laboratorio el mismo día, metas claras por escrito y un plan con lo que sí puedes sostener (los números que vigilamos están en la [guía de control de diabetes](/blog/control-diabetes-pasadena-guia-pacientes)): comida real de tu día a día, caminata y horarios de medicamento. Si aparecen complicaciones que requieren especialista, se orienta la referencia.

${WHY_ES}

${PAYMENT_ES}

${AREAS_ES}`,
    longDescriptionEn: `Diabetes, high blood pressure and high cholesterol do not hurt: that is why they get neglected until they cause damage. Control means measuring, adjusting and measuring again, and that is what we do here, with our own lab and in Spanish.

## How often should I be checked?

With diabetes, hemoglobin A1C is checked every three months while it is above target, and twice a year once it is at goal. Blood pressure, at every visit. Cholesterol, once or twice a year depending on your risk and whether you take medication.

## What does follow-up include?

Lab work (A1C, glucose, lipid panel, kidney function), blood pressure and weight, a review of your medications and how you are actually taking them, and dose adjustments. Also a foot check if you have diabetes, since that is where the serious problems start.

## Can I stop my medication if I feel fine?

Feeling fine is exactly what the medication and the habit changes are for: stopping sends blood pressure and sugar back up, almost always without warning. If something bothers you (dizziness, cough, swelling), say so and the regimen gets changed. Do not stop on your own.

## What can I expect at the first visit?

A consultation with same-day lab work, clear written targets and a plan you can actually keep (the numbers we track are in our [diabetes management guide](/en/blog/control-diabetes-pasadena-guia-pacientes)): real food from your daily life, walking and medication timing. If complications appear that need a specialist, we guide the referral.

${WHY_EN}

${PAYMENT_EN}

${AREAS_EN}`,
  },
  {
    slug: "tiroides",
    order: 2,
    category: "medicina-general",
    icon: "Thermometer",
    title: "Exámenes y Tratamiento de la Tiroides",
    titleEn: "Thyroid Testing & Treatment",
    shortDescription:
      "Exámenes y tratamiento de la tiroides en Spencer Hwy, Pasadena. Pruebas de laboratorio y control. Trato cercano en español y precios cómodos.",
    shortDescriptionEn:
      "Thyroid testing and treatment on Spencer Hwy, Pasadena. Lab tests and follow-up. Friendly care in Spanish and comfortable prices.",
    description:
      "Exámenes y tratamiento de la tiroides en Spencer Hwy, Pasadena. Pruebas de laboratorio y control. Trato cercano en español y precios cómodos.",
    descriptionEn:
      "Thyroid testing and treatment on Spencer Hwy, Pasadena. Lab tests and follow-up. Friendly care in Spanish and comfortable prices.",
    keywords: [
      "tiroides pasadena",
      "examen de tiroides pasadena",
      "hipotiroidismo tratamiento pasadena",
      "doctor tiroides español pasadena",
    ],
    keywordsEn: [
      "thyroid testing pasadena",
      "thyroid doctor pasadena",
      "hypothyroidism treatment pasadena",
      "thyroid clinic pasadena",
    ],
    features: [
      "Pruebas de función tiroidea (TSH, T3, T4)",
      "Diagnóstico de hipo e hipertiroidismo",
      "Tratamiento y ajuste de medicamentos",
      "Seguimiento en español",
    ],
    featuresEn: [
      "Thyroid function tests (TSH, T3, T4)",
      "Diagnosis of hypo- and hyperthyroidism",
      "Treatment and medication adjustment",
      "Follow-up in Spanish",
    ],
    longDescription: `La tiroides regula tu energía, tu peso, tu temperatura y tu ánimo. Cuando trabaja de más o de menos, los síntomas se confunden con estrés durante meses. Una muestra de sangre lo aclara.

## ¿Qué síntomas hacen sospechar?

Cansancio que no se quita, subir o bajar de peso sin cambiar de hábitos, caída del cabello, piel seca, sentir frío cuando nadie más lo siente, estreñimiento, reglas irregulares. Si la tiroides va acelerada: nerviosismo, palpitaciones, temblor en las manos, insomnio y sudoración.

## ¿Qué prueba se hace?

Se empieza con la TSH, que es la que detecta la mayoría de los casos, y según el resultado se añaden T4 libre y T3. No hace falta ayuno. Si ya tomas medicamento para la tiroides, ese día tómalo después de la muestra.

## ¿Cómo es el tratamiento?

El hipotiroidismo se trata con hormona en pastilla, todos los días y en ayunas, y el ajuste se hace con análisis de control a las seis u ocho semanas hasta encontrar tu dosis. El hipertiroidismo requiere una evaluación distinta y, en varios casos, referencia al especialista.

## ¿Con qué frecuencia hay que revisarse?

Mientras se ajusta la dosis, cada dos o tres meses. Ya estable, una o dos veces al año. El embarazo y los cambios de peso importantes obligan a revisar antes, porque la dosis deja de servir. Aquí tienes el [laboratorio](/services/examenes-sangre) y el seguimiento en el mismo lugar.

## ¿Afecta la tiroides al embarazo?

Sí, y bastante. En el embarazo las necesidades cambian y la dosis que servía antes suele quedarse corta, así que conviene revisar la TSH en cuanto sepas que estás embarazada y repetirla durante el seguimiento.

${WHY_ES}

${PAYMENT_ES}

${AREAS_ES}`,
    longDescriptionEn: `Your thyroid regulates energy, weight, temperature and mood. When it runs fast or slow, the symptoms get mistaken for stress for months. A blood sample settles it.

## Which symptoms raise suspicion?

Fatigue that does not lift, gaining or losing weight without changing habits, hair loss, dry skin, feeling cold when nobody else does, constipation, irregular periods. If the thyroid is running fast: anxiety, palpitations, hand tremor, insomnia and sweating.

## Which test is done?

It starts with TSH, which catches most cases, and free T4 and T3 are added depending on the result. No fasting needed. If you already take thyroid medication, take it that day after the sample is drawn.

## What does treatment look like?

Hypothyroidism is treated with a daily hormone tablet taken on an empty stomach, and the dose is adjusted with follow-up labs at six to eight weeks until yours is right. Hyperthyroidism needs a different workup and, in several cases, a specialist referral.

## How often should I be rechecked?

While the dose is being adjusted, every two or three months. Once stable, once or twice a year. Pregnancy and major weight changes call for an earlier check, because the dose stops fitting. The [lab](/en/services/examenes-sangre) and the follow-up are in the same place.

## Does the thyroid affect pregnancy?

Yes, quite a bit. Needs change in pregnancy and the dose that worked before usually falls short, so it is worth checking TSH as soon as you know you are pregnant and repeating it during follow-up.

${WHY_EN}

${PAYMENT_EN}

${AREAS_EN}`,
  },
  {
    slug: "alergias",
    order: 3,
    category: "medicina-general",
    icon: "Leaf",
    title: "Exámenes y Tratamiento de Alergias",
    titleEn: "Allergy Testing & Treatment",
    shortDescription:
      "Exámenes y tratamiento de alergias en Spencer Hwy, Pasadena. Diagnóstico y manejo.",
    shortDescriptionEn:
      "Allergy testing and treatment on Spencer Hwy, Pasadena. Diagnosis and management.",
    description:
      "Exámenes y tratamiento de alergias en Spencer Hwy, Pasadena. Diagnóstico y manejo.",
    descriptionEn:
      "Allergy testing and treatment on Spencer Hwy, Pasadena. Diagnosis and management.",
    keywords: [
      "alergias pasadena",
      "tratamiento de alergias pasadena",
      "doctor de alergias español pasadena",
      "examen de alergias pasadena",
    ],
    keywordsEn: [
      "allergy treatment pasadena",
      "allergy testing pasadena",
      "allergy doctor pasadena",
      "allergy clinic pasadena",
    ],
    features: [
      "Evaluación de síntomas y desencadenantes",
      "Tratamiento de alergias respiratorias y de piel",
      "Manejo de rinitis y congestión",
      "Atención en español",
    ],
    featuresEn: [
      "Evaluation of symptoms and triggers",
      "Treatment of respiratory and skin allergies",
      "Management of rhinitis and congestion",
      "Care in Spanish",
    ],
    longDescription: `En la costa del Golfo la temporada de alergias casi no termina: al polen de primavera le siguen el pasto del verano, la ambrosía del otoño y el moho todo el año por la humedad. Aquí evaluamos qué te está afectando y cómo controlarlo.

## ¿Es alergia o es gripe?

La alergia da comezón (en nariz, ojos o garganta), estornudos en serie y moco claro, dura semanas y empeora en ciertos lugares u horas del día. La gripe trae fiebre y dolor de cuerpo y se va en una semana. Esa diferencia cambia el tratamiento.

## ¿Qué se hace en la consulta?

Se revisa tu historia: en qué época empeora, si hay mascotas, humedad o polvo en casa, si el trabajo te expone a algo. Se examinan nariz, garganta, oídos y pulmones, y si hay sibilancias o falta de aire se valora si además hay asma.

## ¿Qué tratamientos hay?

Antihistamínicos, aerosoles nasales con esteroide, lavados con solución salina y, cuando hay ronchas, tratamiento para la piel. La mayoría mejora en días. Si los síntomas no ceden o vuelven cada año con fuerza, se orienta la referencia al especialista cuando el resultado lo requiere.

## ¿Qué puedo cambiar en casa?

Cerrar ventanas en los días de más polen, bañarse por la noche para no llevar polen a la cama, usar filtro en el aire acondicionado y atacar la humedad del baño, que es donde crece el moho en Pasadena. Son medidas aburridas y funcionan.

## ¿Sirven las pastillas de la farmacia?

A muchas personas sí, y son lo primero que se prueba. Si las tomas a diario y aun así sigues con síntomas, el paso siguiente no es subir la dosis: es revisar si hay rinitis persistente, sinusitis o asma detrás.

${WHY_ES}

${PAYMENT_ES}

${AREAS_ES}`,
    longDescriptionEn: `On the Gulf Coast allergy season barely ends: spring pollen gives way to summer grasses, fall ragweed and year-round mold thanks to the humidity. We work out what is affecting you and how to control it.

## Is it allergy or a cold?

Allergy itches (nose, eyes or throat), brings sneezing fits and clear mucus, lasts weeks and gets worse in certain places or at certain hours. A cold brings fever and body aches and clears in a week. That difference changes the treatment.

## What happens during the visit?

We go through your history: which season is worse, whether there are pets, damp or dust at home, whether work exposes you to something. We examine nose, throat, ears and lungs, and if there is wheezing or shortness of breath we assess whether asthma is also involved.

## What treatments are available?

Antihistamines, steroid nasal sprays, saline rinses and, when there are hives, treatment for the skin. Most people improve within days. If symptoms do not ease or come back hard every year, we guide a specialist referral when results call for it.

## What can I change at home?

Keep windows closed on high-pollen days, shower at night so pollen does not reach your bed, use a filter on the air conditioning and go after bathroom humidity, which is where mold grows in Pasadena. Boring measures, and they work.

## Do over-the-counter pills work?

For many people yes, and they are the first thing to try. If you take them daily and still have symptoms, the next step is not a higher dose: it is checking whether persistent rhinitis, sinusitis or asthma is behind it.

${WHY_EN}

${PAYMENT_EN}

${AREAS_EN}`,
  },
  {
    slug: "enfermedades-respiratorias",
    order: 4,
    category: "medicina-general",
    icon: "Wind",
    title: "Pruebas de Flu y COVID y Enfermedades Respiratorias",
    titleEn: "Flu & COVID Testing and Respiratory Illness Care",
    shortDescription:
      "Pruebas de flu y COVID y tratamiento de enfermedades respiratorias en Spencer Hwy, Pasadena. Sin cita previa. Trato cercano en español y precios cómodos.",
    shortDescriptionEn:
      "Flu and COVID testing and respiratory illness treatment on Spencer Hwy, Pasadena. Walk-ins welcome. Friendly care in Spanish and comfortable prices.",
    description:
      "Pruebas de flu y COVID y tratamiento de enfermedades respiratorias en Spencer Hwy, Pasadena. Sin cita previa. Trato cercano en español y precios cómodos.",
    descriptionEn:
      "Flu and COVID testing and respiratory illness treatment on Spencer Hwy, Pasadena. Walk-ins welcome. Friendly care in Spanish and comfortable prices.",
    keywords: [
      "prueba de covid pasadena",
      "prueba de flu pasadena",
      "tratamiento gripe pasadena",
      "enfermedades respiratorias pasadena",
    ],
    keywordsEn: [
      "covid test pasadena",
      "flu test pasadena",
      "flu treatment pasadena",
      "respiratory illness pasadena",
    ],
    features: [
      "Prueba rápida de flu y COVID",
      "Diagnóstico el mismo día",
      "Tratamiento de gripe, tos y bronquitis",
      "Atención sin cita en español",
    ],
    featuresEn: [
      "Rapid flu and COVID testing",
      "Same-day diagnosis",
      "Treatment of flu, cough and bronchitis",
      "Walk-in care in Spanish",
    ],
    longDescription: `Cuando llegan la fiebre y la tos, lo primero es saber qué es. Hacemos pruebas rápidas de influenza y COVID en la clínica, con resultado en minutos, y se indica el tratamiento en la misma visita.

## ¿Es flu, COVID o un resfriado?

Los tres comparten síntomas y no se distinguen a simple vista. La influenza suele empezar de golpe, con fiebre alta y dolor de cuerpo; el resfriado avanza despacio y rara vez da fiebre alta; el COVID varía mucho. La prueba lo aclara en minutos.

## ¿Cuándo conviene hacerse la prueba?

En los primeros días de síntomas, que es cuando el resultado es más confiable y cuando el tratamiento antiviral todavía sirve. También si convives con personas mayores, embarazadas o con enfermedades crónicas, porque el resultado cambia lo que hay que hacer en casa.

## ¿Qué se trata aquí?

Gripe, bronquitis, faringitis, sinusitis y tos persistente. Se revisan oídos, garganta y pulmones, y se decide si hace falta antibiótico, que no sirve para infecciones por virus y por eso no se receta por rutina.

## ¿Cuándo hay que ir a urgencias?

Falta de aire en reposo, labios o uñas morados, dolor de pecho, confusión, fiebre que no baja en varios días o empeoramiento después de haber mejorado. Eso no espera a una consulta: es sala de emergencias.

## ¿Me dan justificante para el trabajo o la escuela?

Sí. Si necesitas constancia de la visita o indicación de reposo, dilo al registrarte y sale con la consulta, sin volver otro día por el papel.

${WHY_ES}

${PAYMENT_ES}

${AREAS_ES}`,
    longDescriptionEn: `When fever and cough arrive, the first thing is knowing what it is. We run rapid influenza and COVID tests at the clinic, with results in minutes, and treatment is prescribed during the same visit.

## Is it flu, COVID or a cold?

All three share symptoms and cannot be told apart by eye. Influenza usually starts abruptly, with high fever and body aches; a cold builds slowly and rarely brings high fever; COVID varies widely. The test settles it in minutes.

## When should I get tested?

In the first days of symptoms, when the result is most reliable and antiviral treatment still helps. Also if you live with older adults, pregnant women or people with chronic conditions, because the result changes what you do at home.

## What gets treated here?

Flu, bronchitis, pharyngitis, sinusitis and lingering cough. We check ears, throat and lungs and decide whether an antibiotic is needed, which does nothing for viral infections and is therefore not prescribed routinely.

## When should I go to the emergency room?

Shortness of breath at rest, blue lips or nails, chest pain, confusion, fever that will not come down for days, or getting worse after improving. That does not wait for a clinic visit.

## Do you provide a work or school note?

Yes. If you need proof of the visit or a rest recommendation, say so when you check in and it comes with the visit, without coming back another day for the paperwork. We can also note the dates you should stay home if the test is positive.

${WHY_EN}

${PAYMENT_EN}

${AREAS_EN}`,
  },
  {
    slug: "examen-fisico-escolar",
    order: 5,
    category: "examenes",
    icon: "ClipboardList",
    title: "Chequeos Físicos Escolares y Deportivos",
    titleEn: "School & Sports Physical Exams",
    shortDescription:
      "Chequeos físicos escolares y deportivos en Spencer Hwy, Pasadena. Rápidos. Solo llega; no ocupas cita.",
    shortDescriptionEn:
      "School and sports physical exams on Spencer Hwy, Pasadena. Fast. Just show up; no appointment necessary.",
    description:
      "Chequeos físicos escolares y deportivos en Spencer Hwy, Pasadena. Rápidos. Solo llega; no ocupas cita.",
    descriptionEn:
      "School and sports physical exams on Spencer Hwy, Pasadena. Fast. Just show up; no appointment necessary.",
    keywords: [
      "examen fisico escolar pasadena",
      "physical para la escuela pasadena",
      "examen deportivo pasadena",
      "chequeo escolar pasadena",
    ],
    keywordsEn: [
      "school physical pasadena",
      "sports physical pasadena",
      "school physical exam pasadena",
      "kids physical pasadena",
    ],
    features: [
      "Examen físico completo",
      "Revisión de signos vitales",
      "Formularios escolares y deportivos llenados",
      "Atención en español",
    ],
    featuresEn: [
      "Complete physical exam",
      "Vital-signs check",
      "School and sports forms completed",
      "Care in Spanish",
    ],
    longDescription: `El examen físico escolar y deportivo revisa que el niño o el joven pueda estudiar y competir sin riesgo. En la Michoacana lo hacemos sin cita, en español y con el formulario de la escuela llenado y firmado antes de que salgas.

## ¿Qué se revisa?

Peso, talla, presión arterial, vista y oído, corazón y pulmones, columna y movilidad de rodillas y tobillos, más las preguntas sobre desmayos, dolor de pecho al hacer ejercicio y antecedentes familiares de problemas cardiacos. Esa parte del cuestionario es la que más casos detecta.

## ¿Qué formularios llenan?

El de tu escuela o distrito y el de deportes escolares de Texas, que en la mayoría de las preparatorias es el formulario de la UIL. Trae el papel que te dieron; si lo olvidaste, dinos de qué escuela es.

## ¿Qué debo llevar?

Identificación del padre o tutor, la cartilla de vacunas del estudiante, lentes si los usa y el nombre de los medicamentos que tome. Si el chico usa inhalador para el asma, tráelo: se anota en el formulario y evita problemas en la práctica.

## ¿Cuándo conviene hacerlo?

Antes de que empiece la temporada, no el día de la primera práctica. En julio y agosto se juntan todas las familias; el resto del año se hace en una sola visita, y tenemos horario de tarde y fines de semana, que es cuando se puede sin faltar a clases ni al trabajo.

## ¿Vale para guardería, deportes de adultos o campamentos?

Sí. El examen es el mismo y cambia el formulario. Trae el que te pidieron, sea de la escuela, la liga o el campamento, y lo llenamos y firmamos en la visita.

${WHY_ES}

${PAYMENT_ES}

${AREAS_ES}`,
    longDescriptionEn: `A school and sports physical checks that a child or teen can study and compete safely. At La Michoacana we do it walk-in, in Spanish, with the school form filled out and signed before you leave.

## What gets checked?

Weight, height, blood pressure, vision and hearing, heart and lungs, spine and knee and ankle mobility, plus the questions about fainting, chest pain during exercise and family history of heart problems. That part of the questionnaire is what catches the most cases.

## Which forms do you complete?

Your school or district form and the Texas school sports form, which at most high schools is the UIL form. Bring the paper they gave you; if you forgot it, tell us which school it is for.

## What should I bring?

Parent or guardian ID, the student's vaccination record, glasses if they wear them and the names of any medications. If your child uses an asthma inhaler, bring it: it goes on the form and prevents problems at practice.

## When should we come?

Before the season starts, not on the day of the first practice. July and August are when every family shows up; the rest of the year it takes a single visit, and we have evening and weekend hours, which is when most families can come without missing school or work.

## Is it valid for daycare, adult sports or camps?

Yes. The exam is the same; only the form changes. Bring the one you were given, whether it is from the school, the league or the camp, and we complete and sign it during the visit.

${WHY_EN}

${PAYMENT_EN}

${AREAS_EN}`,
  },
  {
    slug: "ginecologia",
    order: 6,
    category: "salud-mujer",
    icon: "Flower2",
    highlighted: true,
    title: "Ginecología: Papanicolaou, Ultrasonido y Anticonceptivos",
    titleEn: "Gynecology: Pap Smear, Ultrasound & Birth Control",
    shortDescription:
      "Clínica para la mujer: papanicolaou, ultrasonido pélvico, cultivos vaginales y anticonceptivos, con privacidad y en español.",
    shortDescriptionEn:
      "Women's clinic: Pap smear, pelvic ultrasound, vaginal cultures and birth control, with privacy and in Spanish.",
    description:
      "Clínica para la mujer en Pasadena, TX: papanicolaou, ultrasonido pélvico, cultivos e inyección anticonceptiva. Consulta inicial gratis y en español.",
    descriptionEn:
      "Women's clinic on Spencer Hwy, Pasadena: Pap smear, pelvic ultrasound, cultures and the birth control shot. Free initial consultation.",
    keywords: [
      "clinica para la mujer pasadena",
      "ginecologia cerca de mi pasadena",
      "clinica hispana ginecologia pasadena",
      "papanicolaou pasadena",
      "cultivo vaginal pasadena",
      "infeccion vaginal tratamiento pasadena",
    ],
    keywordsEn: [
      "women's clinic pasadena",
      "gynecology near me pasadena",
      "pap smear pasadena",
      "vaginal culture pasadena",
      "vaginal infection treatment pasadena",
    ],
    features: [
      "Papanicolaou y chequeo ginecológico",
      "Cultivos vaginales",
      "Ultrasonido pélvico",
      "Inyección anticonceptiva",
      "Tratamiento de infecciones vaginales",
      "Atención privada en español",
      "Espacio cómodo, seguro y confidencial",
    ],
    featuresEn: [
      "Pap smear and gynecological checkup",
      "Vaginal cultures",
      "Pelvic ultrasound",
      "Birth control shot",
      "Treatment of vaginal infections",
      "Private care in Spanish",
      "A comfortable, safe and confidential space",
    ],
    longDescription: `Somos una clínica para la mujer en Spencer Hwy: la consulta de ginecología se atiende sin cita o, si lo prefieres, llamas y agendas tu cita, siempre en español y con privacidad. Se hace papanicolaou, cultivos vaginales, ultrasonido pélvico y tratamiento de las infecciones más comunes, con el laboratorio en el mismo lugar, y para la primera visita la consulta inicial es gratis mientras que los exámenes y el tratamiento que hagan falta se pagan aparte.

## ¿Cada cuánto toca el papanicolaou?

De los 21 a los 29 años, cada tres años. De los 30 a los 65, cada tres años, o cada cinco si se combina con la prueba de VPH. Ese calendario es para mujeres sin síntomas: si hay sangrado raro, dolor o flujo con mal olor, se revisa cuando pasa.

## ¿Qué se revisa en la consulta?

Motivo de tu visita y síntomas, papanicolaou si toca, cultivo vaginal cuando hay flujo o molestias, prueba de embarazo si aplica y orientación sobre métodos anticonceptivos, todo en español.

## ¿También hacen ultrasonido y ponen la inyección anticonceptiva?

Sí. El ultrasonido pélvico se hace aquí mismo cuando hay dolor bajo el vientre, sangrado fuera de la regla o hace falta mirar el útero y los ovarios, y te explicamos en español lo que aparece en la pantalla (más en [ultrasonido](/services/ultrasonido)). Si quieres planificar, eliges entre pastillas e inyección anticonceptiva después de confirmar que no hay embarazo; las opciones están en [anticonceptivos](/services/anticonceptivos).

## Clínica para la mujer: cómoda, segura y confidencial

Somos una clínica hispana de ginecología y una clínica para mujeres en Pasadena: la consulta ginecológica, el papanicolaou y el ultrasonido se hacen en un mismo lugar, en un espacio cómodo, seguro y confidencial, con el equipo hispano de Nueva Salud Michoacana:

- **Consulta de ginecología gratis:** la consulta inicial no se cobra
- **Ultrasonidos** en la clínica
- **Anticoncepción hormonal:** inyección anticonceptiva y pastillas
- **Agenda tu cita** o llega sin cita

## ¿Cómo me preparo?

Evita duchas vaginales, óvulos y relaciones 48 horas antes del papanicolaou, porque alteran la muestra. Anota la fecha de tu última regla y, si puedes, agenda fuera de esos días.

## ¿Y si me da pena?

Es normal, sobre todo la primera vez. Puedes pedir que te acompañe alguien de confianza y pedir que te expliquen en español las veces que haga falta. El cáncer de cuello uterino es de los pocos que se previenen con una prueba sencilla, y casi todos los casos aparecen en mujeres que llevaban años sin hacérsela.

## ¿Atienden si estoy embarazada?

Confirmamos el embarazo, calculamos las semanas y revisamos lo básico: presión, peso y análisis.

## ¿Qué pasa si el papanicolaou sale alterado?

No significa cáncer. La mayoría de los resultados anormales son cambios leves que se vigilan o infecciones que se tratan. Te explicamos qué dice el resultado, si hay que repetirlo y en qué plazo.

${WHY_ES}

${PAYMENT_ES}

${AREAS_ES}`,
    longDescriptionEn: `We are a women's clinic on Spencer Hwy: gynecology visits are walk-in or, if you prefer, you call and book an appointment, always in Spanish and in private. We do Pap smears, vaginal cultures, pelvic ultrasound and treatment of the most common infections, with the lab in the same place, and on your first visit the initial consultation is free while any tests and treatment you need are paid separately.

## How often is a Pap smear due?

Ages 21 to 29, every three years. Ages 30 to 65, every three years, or every five when combined with HPV testing. That schedule is for women without symptoms: unusual bleeding, pain or foul-smelling discharge gets checked when it happens.

## What does the visit cover?

The reason for your visit and your symptoms, a Pap smear if due, a vaginal culture when there is discharge or discomfort, a pregnancy test if it applies, and guidance on birth control, all in Spanish.

## Do you also do ultrasounds and give the birth control shot?

Yes. The pelvic ultrasound is done right here when there is lower belly pain, bleeding between periods or the uterus and ovaries need a look, and we explain in Spanish what shows on the screen (more under [ultrasound](/en/services/ultrasonido)). If you want to plan, you choose between the pill and the birth control shot once pregnancy has been ruled out; the options are under [birth control](/en/services/anticonceptivos).

## Women's clinic: comfortable, safe and confidential

We are a Hispanic gynecology clinic and a clinic for women in Pasadena: the gynecology visit, the Pap smear and the ultrasound are done in one place, in a comfortable, safe and confidential space, with the Hispanic team at Nueva Salud Michoacana:

- **Free gynecology visit:** the initial visit is free of charge
- **Ultrasounds** at the clinic
- **Hormonal birth control:** the birth control shot and pills
- **Book your appointment** or walk in

## How do I prepare?

Avoid douching, vaginal creams and sex for 48 hours before a Pap smear, since they alter the sample. Note the date of your last period and, if you can, schedule outside those days.

## What if I feel embarrassed?

That is normal, especially the first time. You can ask someone you trust to come in with you and ask for explanations in Spanish as many times as you need. Cervical cancer is one of the few that a simple test prevents, and almost all cases appear in women who had gone years without one.

## Do you see pregnant patients?

We confirm the pregnancy, calculate the weeks and check the basics: blood pressure, weight and lab work.

## What if my Pap smear is abnormal?

It does not mean cancer. Most abnormal results are mild changes that get monitored or infections that get treated. We explain what the result says, whether it should be repeated and when.

${WHY_EN}

${PAYMENT_EN}

${AREAS_EN}`,
  },
  {
    slug: "prueba-embarazo",
    order: 7,
    category: "salud-mujer",
    icon: "Baby",
    title: "Examen y Diagnóstico de Embarazo",
    titleEn: "Pregnancy Testing & Confirmation",
    shortDescription:
      "Examen y diagnóstico de embarazo en Spencer Hwy, Pasadena. Pruebas confiables y orientación. Trato cercano en español y precios cómodos.",
    shortDescriptionEn:
      "Pregnancy testing and confirmation on Spencer Hwy, Pasadena. Reliable tests and guidance. Friendly care in Spanish and comfortable prices.",
    description:
      "Examen y diagnóstico de embarazo en Spencer Hwy, Pasadena. Pruebas confiables y orientación. Trato cercano en español y precios cómodos.",
    descriptionEn:
      "Pregnancy testing and confirmation on Spencer Hwy, Pasadena. Reliable tests and guidance. Friendly care in Spanish and comfortable prices.",
    keywords: [
      "prueba de embarazo pasadena",
      "examen de embarazo pasadena",
      "confirmar embarazo pasadena",
      "test de embarazo español pasadena",
    ],
    keywordsEn: [
      "pregnancy test pasadena",
      "pregnancy confirmation pasadena",
      "confirm pregnancy pasadena",
      "pregnancy testing pasadena",
    ],
    features: [
      "Prueba de embarazo confiable",
      "Confirmación médica",
      "Orientación sobre próximos pasos",
      "Atención en español",
    ],
    featuresEn: [
      "Reliable pregnancy test",
      "Medical confirmation",
      "Guidance on next steps",
      "Care in Spanish",
    ],
    longDescription: `La prueba de embarazo se hace aquí en minutos, con orina o con sangre, y el resultado se explica en privado junto con las opciones de lo que sigue.

## ¿Cuándo conviene hacerla?

La prueba de orina es confiable desde el primer día de retraso; antes de eso puede salir negativa aunque haya embarazo. La de sangre detecta niveles más bajos y sirve unos días antes, además de indicar si el embarazo va avanzando cuando hay dudas.

## ¿Qué pasa si sale positiva?

Se confirma el resultado, se calculan las semanas y se revisa lo básico: presión, peso y análisis. Te explicamos las opciones de control prenatal.

## ¿Y si sale negativa pero no me baja?

El retraso también viene por estrés, cambios de peso, problemas de tiroides, síndrome de ovario poliquístico o anticonceptivos. Si la regla no llega en una o dos semanas, conviene repetir la prueba y revisar esas causas en [consulta ginecológica](/services/ginecologia).

## ¿Es privado?

Sí. Tu resultado es tuyo y se explica en privado, sin juicios y en español. Puedes venir sola o acompañada, sin cita y sin seguro médico.

## ¿Cuánto tarda el resultado?

La prueba de orina da resultado en minutos, ahí mismo. La de sangre se procesa en el laboratorio de la clínica y se entrega el mismo día en la mayoría de los casos, con la explicación de qué significa el número.

## ¿Qué hago mientras decido?

Si el resultado es positivo y aún no tienes claro el siguiente paso, hay cosas que ayudan desde el primer día: empezar ácido fólico, evitar alcohol y tabaco, y revisar con nosotros los medicamentos que tomas, porque algunos se cambian en el embarazo.

${WHY_ES}

${PAYMENT_ES}

${AREAS_ES}`,
    longDescriptionEn: `A pregnancy test is done here in minutes, by urine or blood, and the result is explained privately along with the options for what comes next.

## When should I take it?

The urine test is reliable from the first day of a missed period; before that it can read negative even with a pregnancy. The blood test detects lower levels and works a few days earlier, and it can also show whether a pregnancy is progressing when there is doubt.

## What if it is positive?

The result is confirmed, the weeks are calculated and the basics are checked: blood pressure, weight and lab work. We explain prenatal care options.

## What if it is negative but my period has not come?

A late period also comes from stress, weight changes, thyroid problems, polycystic ovary syndrome or birth control. If your period does not arrive within a week or two, it is worth repeating the test and reviewing those causes at a [gynecological visit](/en/services/ginecologia).

## Is it private?

Yes. Your result is yours and it is explained in private, without judgment and in Spanish. You can come alone or with someone, without an appointment or insurance.

## How long do results take?

The urine test gives a result in minutes, right here. The blood test is processed in the clinic lab and is usually ready the same day, with an explanation of what the number means.

## What can I do while I decide?

If the result is positive and the next step is not clear yet, some things help from day one: starting folic acid, avoiding alcohol and tobacco, and reviewing your medications with us, since some are changed during pregnancy.

${WHY_EN}

${PAYMENT_EN}

${AREAS_EN}`,
  },
  {
    slug: "anticonceptivos",
    order: 8,
    category: "salud-mujer",
    icon: "Tablets",
    title: "Tratamientos Anticonceptivos",
    titleEn: "Contraceptive Methods",
    shortDescription:
      "Tratamientos anticonceptivos en Spencer Hwy, Pasadena: orientación, pastillas e inyección. Trato cercano en español y precios cómodos.",
    shortDescriptionEn:
      "Contraceptive methods on Spencer Hwy, Pasadena: guidance, pills and injection. Friendly care in Spanish and comfortable prices.",
    description:
      "Tratamientos anticonceptivos en Spencer Hwy, Pasadena: orientación, pastillas e inyección. Trato cercano en español y precios cómodos.",
    descriptionEn:
      "Contraceptive methods on Spencer Hwy, Pasadena: guidance, pills and injection. Friendly care in Spanish and comfortable prices.",
    keywords: [
      "anticonceptivos pasadena",
      "metodos anticonceptivos pasadena",
      "inyeccion anticonceptiva pasadena",
      "pastillas anticonceptivas pasadena",
    ],
    keywordsEn: [
      "birth control pasadena",
      "contraception clinic pasadena",
      "birth control shot pasadena",
      "birth control pills pasadena",
    ],
    features: [
      "Orientación personalizada",
      "Pastillas e inyección anticonceptiva",
      "Inicio y seguimiento del método",
      "Atención en español",
    ],
    featuresEn: [
      "Personalized guidance",
      "Birth control pills and injection",
      "Method start and follow-up",
      "Care in Spanish",
    ],
    longDescription: `Aquí puedes hablar de anticoncepción sin juicios y empezar el método el mismo día. Se revisa tu salud, se comparan las opciones disponibles y te explicamos qué esperar los primeros meses.

## ¿Qué métodos se manejan aquí?

Pastillas anticonceptivas e inyección, con inicio y seguimiento en la clínica. También retiramos [implantes subdérmicos](/services/extraccion-implantes).

## ¿Cómo se elige el método?

Según tu salud, tus planes y tu rutina. Se preguntan antecedentes de trombosis, migraña con aura, presión alta, tabaquismo y lactancia, porque esos datos descartan algunas opciones. La que se te olvide tomar todos los días no es la mejor opción para ti, aunque sea la más popular.

## ¿Qué efectos son normales al principio?

Manchado entre reglas durante los primeros dos o tres meses, sensibilidad en los senos o cambios leves de ánimo. Suelen ceder. Lo que no es normal: dolor de pierna, dolor de pecho, falta de aire o dolor de cabeza intenso con alteraciones en la vista.

## ¿Necesito cita o receta previa?

No. Llega sin cita y sin seguro. Si llevas tiempo sin revisión, se aprovecha para valorar [atención ginecológica](/services/ginecologia) y, si toca, hacer papanicolaou o [prueba de embarazo](/services/prueba-embarazo). Aquí explicamos [cada cuánto toca el papanicolaou](/blog/ginecologos-hispanos-pasadena-hablan-espanol).

## ¿Qué pasa si se me olvida una dosis?

Depende del método y de cuántas horas hayan pasado. Pregunta en la consulta qué hacer en tu caso concreto y guarda la indicación: es la duda más frecuente y la que más embarazos no planeados provoca cuando se resuelve con lo que dice internet.

${WHY_ES}

${PAYMENT_ES}

${AREAS_ES}`,
    longDescriptionEn: `Here you can talk about birth control without judgment and start a method the same day. We review your health, compare the available options and explain what to expect in the first months.

## Which methods do you offer?

Birth control pills and the injection, started and followed up at the clinic. We also remove [subdermal implants](/en/services/extraccion-implantes).

## How is a method chosen?

Based on your health, your plans and your routine. We ask about blood clots, migraine with aura, high blood pressure, smoking and breastfeeding, because those rule out some options. The one you forget to take daily is not the best one for you, however popular it is.

## Which side effects are normal at first?

Spotting between periods during the first two or three months, breast tenderness or mild mood changes. They usually settle. What is not normal: leg pain, chest pain, shortness of breath or a severe headache with vision changes.

## Do I need an appointment or a prescription?

No. Walk in, no insurance needed. If it has been a while since your last checkup, we can also cover [gynecological care](/en/services/ginecologia) and, if due, a Pap smear or a [pregnancy test](/en/services/prueba-embarazo). We explain [how often a Pap smear is due](/en/blog/ginecologos-hispanos-pasadena-hablan-espanol).

## What if I miss a dose?

It depends on the method and how many hours have passed. Ask at the visit what to do in your specific case and keep the instructions: it is the most common question, and the one that causes the most unplanned pregnancies when it gets answered by the internet.

${WHY_EN}

${PAYMENT_EN}

${AREAS_EN}`,
  },
  {
    slug: "extraccion-implantes",
    order: 9,
    category: "salud-mujer",
    icon: "Bandage",
    title: "Extracción de Implantes Subdérmicos",
    titleEn: "Subdermal Implant Removal",
    shortDescription:
      "Extracción de implantes subdérmicos en Spencer Hwy, Pasadena, procedimiento seguro. Trato cercano en español y precios cómodos.",
    shortDescriptionEn:
      "Subdermal implant removal on Spencer Hwy, Pasadena, a safe procedure. Friendly care in Spanish and comfortable prices.",
    description:
      "Extracción de implantes subdérmicos en Spencer Hwy, Pasadena, procedimiento seguro. Trato cercano en español y precios cómodos.",
    descriptionEn:
      "Subdermal implant removal on Spencer Hwy, Pasadena, a safe procedure. Friendly care in Spanish and comfortable prices.",
    keywords: [
      "extraccion de implante subdermico pasadena",
      "quitar implante del brazo pasadena",
      "retiro de implante anticonceptivo pasadena",
      "remover implante pasadena",
    ],
    keywordsEn: [
      "subdermal implant removal pasadena",
      "arm implant removal pasadena",
      "contraceptive implant removal pasadena",
      "birth control implant removal pasadena",
    ],
    features: [
      "Procedimiento ambulatorio",
      "Anestesia local",
      "Personal capacitado",
      "Cuidado posterior explicado",
    ],
    featuresEn: [
      "Outpatient procedure",
      "Local anesthesia",
      "Trained staff",
      "After-care explained",
    ],
    longDescription: `El implante subdérmico se retira con anestesia local en la misma visita. En la Michoacana lo hacemos sin cita, en español, y te explicamos qué esperar después y qué opciones tienes si quieres seguir con un método anticonceptivo.

## ¿Cuándo hay que retirarlo?

Cuando cumple su tiempo de duración, cuando quieres embarazarte o cuando el método te está dando molestias que no mejoran, como sangrados irregulares que ya te cansaron. También si sientes el implante doblado o fuera de su sitio.

## ¿Cómo es el procedimiento?

Primero se localiza el implante con los dedos, se limpia la zona y se aplica anestesia local: sientes el piquete y después presión, no dolor. Se hace una incisión pequeña, se retira el implante y se cierra con un vendaje. Son unos minutos y sales caminando.

## ¿Qué cuidados siguen después?

Mantén el vendaje seco 24 horas, evita cargar peso con ese brazo dos o tres días y vigila la zona. Es normal un moretón. Si aparece enrojecimiento que crece, pus o fiebre, regresa: eso sí hay que revisarlo.

## ¿Y si quiero seguir cuidándome?

Puedes cambiar de método el mismo día. Te explicamos las opciones disponibles aquí, como pastillas o inyección, en la consulta de [anticonceptivos](/services/anticonceptivos).

## ¿Retiran implantes colocados en otra clínica?

Sí, siempre que se pueda localizar por palpación y esté en su sitio habitual del brazo. Si está muy profundo, se movió o no se palpa, no se intenta a ciegas: forzar la búsqueda es lo que deja cicatriz.

${WHY_ES}

${PAYMENT_ES}

${AREAS_ES}`,
    longDescriptionEn: `A subdermal implant is removed with local anesthesia in the same visit. At La Michoacana we do it walk-in, in Spanish, and explain what to expect afterward and what your options are if you want to stay on a birth control method.

## When should it come out?

When it reaches the end of its lifespan, when you want to get pregnant, or when the method is causing side effects that are not improving, such as irregular bleeding you are tired of. Also if the implant feels bent or out of place.

## What does the procedure involve?

The implant is located by touch, the area is cleaned and local anesthesia is given: you feel the pinch, then pressure, not pain. A small incision is made, the implant comes out and the site is bandaged. It takes a few minutes and you walk out.

## What aftercare is needed?

Keep the bandage dry for 24 hours, avoid lifting weight with that arm for two or three days, and watch the area. Bruising is normal. If you get spreading redness, pus or fever, come back: that does need to be checked.

## What if I want to stay protected?

You can switch methods the same day. We go over the options available here, such as pills or the injection, at the [birth control](/en/services/anticonceptivos) visit.

## Do you remove implants placed at another clinic?

Yes, as long as it can be located by touch and sits in its usual spot on the arm. If it is deep, has moved or cannot be felt, it is not attempted blind: forcing the search is what leaves a scar.

${WHY_EN}

${PAYMENT_EN}

${AREAS_EN}`,
  },
  {
    slug: "salud-hombre",
    order: 10,
    category: "medicina-general",
    icon: "Mars",
    highlighted: true,
    title: "Salud del Hombre: Próstata (PSA) y Perfil Hormonal",
    titleEn: "Men's Health: Prostate (PSA) & Hormone Panel",
    shortDescription:
      "Exámenes del hombre en Spencer Hwy, Pasadena: antígeno prostático (PSA) y perfil hormonal. Laboratorio y atención.",
    shortDescriptionEn:
      "Men's health exams on Spencer Hwy, Pasadena: prostate antigen (PSA) and hormone panel. Lab work and care.",
    description:
      "Exámenes del hombre en Spencer Hwy, Pasadena: antígeno prostático (PSA) y perfil hormonal. Laboratorio y atención.",
    descriptionEn:
      "Men's health exams on Spencer Hwy, Pasadena: prostate antigen (PSA) and hormone panel. Lab work and care.",
    keywords: [
      "examen del hombre pasadena",
      "prueba psa pasadena",
      "examen de prostata pasadena",
      "chequeo de salud del hombre pasadena",
    ],
    keywordsEn: [
      "mens health pasadena",
      "psa test pasadena",
      "prostate exam pasadena",
      "mens checkup pasadena",
    ],
    features: [
      "Antígeno prostático (PSA)",
      "Nivel de testosterona",
      "Chequeo general del hombre",
      "Resultados explicados en español",
    ],
    featuresEn: [
      "Prostate antigen (PSA)",
      "Testosterone level",
      "General men's checkup",
      "Results explained in Spanish",
    ],
    longDescription: `Los exámenes de salud del hombre revisan lo que suele pasar desapercibido: próstata, hormonas, azúcar, presión y colesterol. En la Michoacana se hacen sin cita, con el laboratorio en el mismo lugar y los resultados explicados en español.

## ¿A partir de qué edad conviene?

La conversación sobre el PSA empieza normalmente a los 50 años, y antes, hacia los 40 o 45, si hay padre o hermano con cáncer de próstata o si eres afroamericano. La presión, la glucosa y el colesterol se revisan desde los 30, sobre todo si hay sobrepeso o antecedentes familiares.

## ¿Qué incluye la visita?

Chequeo general con presión y peso, análisis de sangre con PSA y perfil hormonal, revisión de síntomas urinarios (levantarse de noche, chorro débil, ardor) y de señales de fatiga, ánimo bajo o falta de sueño que muchos hombres normalizan durante años.

## ¿Qué significa un PSA alto?

No significa cáncer. El valor sube también por inflamación de la próstata, por una infección urinaria, por andar en bicicleta o después de eyacular. Por eso se interpreta junto con tus síntomas y, si hace falta, se repite.

## ¿Y si me siento cansado todo el tiempo?

El cansancio tiene muchas causas y conviene medir antes de suponer. En la misma muestra se revisan azúcar, tiroides, vitamina B12 y hormonas. Si el resultado pide tratamiento, se empieza en la visita, y si necesitas seguimiento, tienes el [control de condiciones crónicas](/services/condiciones-cronicas) aquí mismo.

## ¿Hace falta ayuno para estos exámenes?

Para el perfil de lípidos y la glucosa en ayunas, sí: de 8 a 12 horas. El PSA y el perfil hormonal no lo requieren, aunque conviene hacerlos por la mañana porque la testosterona varía a lo largo del día.

${WHY_ES}

${PAYMENT_ES}

${AREAS_ES}`,
    longDescriptionEn: `Men's health exams check what usually goes unnoticed: prostate, hormones, blood sugar, blood pressure and cholesterol. At La Michoacana they are walk-in, with the lab on site and results explained in Spanish.

## At what age should I start?

The PSA conversation usually starts at 50, and earlier, around 40 to 45, if your father or brother had prostate cancer or if you are African American. Blood pressure, glucose and cholesterol get checked from age 30, especially with extra weight or family history.

## What does the visit include?

A general check with blood pressure and weight, blood work with PSA and a hormone panel, a review of urinary symptoms (getting up at night, weak stream, burning) and of the fatigue, low mood or poor sleep that many men put up with for years.

## What does a high PSA mean?

It does not mean cancer. The value also rises with prostate inflammation, a urinary infection, cycling or recent ejaculation. That is why it is read alongside your symptoms and, if needed, repeated.

## What if I am tired all the time?

Fatigue has many causes and it is worth measuring before assuming. The same sample covers blood sugar, thyroid, vitamin B12 and hormones. If the result calls for treatment, it starts during the visit, and if you need follow-up, [chronic condition care](/en/services/condiciones-cronicas) is right here.

## Do these tests require fasting?

For the lipid panel and fasting glucose, yes: 8 to 12 hours. PSA and the hormone panel do not, though morning is better because testosterone varies through the day.

${WHY_EN}

${PAYMENT_EN}

${AREAS_EN}`,
  },
  {
    slug: "examenes-sangre",
    order: 11,
    category: "laboratorio",
    icon: "FlaskConical",
    highlighted: true,
    title: "Análisis y Exámenes de Sangre | Laboratorio",
    titleEn: "Blood Tests & Blood Work | Lab",
    shortDescription:
      "Análisis y exámenes de sangre en Spencer Hwy, Pasadena: biometría, química, glucosa, colesterol y más. Resultados.",
    shortDescriptionEn:
      "Blood tests on Spencer Hwy, Pasadena: CBC, chemistry, glucose, cholesterol and more. Results. Friendly care in Spanish and comfortable prices.",
    description:
      "Análisis y exámenes de sangre en Spencer Hwy, Pasadena: biometría, química, glucosa, colesterol y más. Resultados.",
    descriptionEn:
      "Blood tests on Spencer Hwy, Pasadena: CBC, chemistry, glucose, cholesterol and more. Results. Friendly care in Spanish and comfortable prices.",
    keywords: [
      "examenes de sangre pasadena",
      "analisis de sangre pasadena",
      "laboratorio pasadena",
      "laboratorio cerca de mi pasadena",
    ],
    keywordsEn: [
      "blood test pasadena",
      "blood work pasadena",
      "lab near me pasadena",
      "clinical lab pasadena",
    ],
    features: [
      "Biometría y química sanguínea",
      "Glucosa, colesterol y triglicéridos",
      "Pruebas de tiroides, hígado y riñón",
      "Prueba e inyección de vitamina B12",
      "Resultados explicados en español",
    ],
    featuresEn: [
      "CBC and blood chemistry",
      "Glucose, cholesterol and triglycerides",
      "Thyroid, liver and kidney tests",
      "Vitamin B12 test and injection",
      "Results explained in Spanish",
    ],
    longDescription: `El laboratorio está dentro de la clínica: la muestra se toma en el momento, sin cita, y los resultados te los explicamos en español, sin tecnicismos. Si nunca has venido, aquí contamos [cómo funciona una visita](/blog/bienvenidos-clinica-hispana-nueva-salud).

## ¿Qué estudios se hacen?

Biometría hemática, química sanguínea, hemoglobina glicosilada (A1C), perfil de lípidos, perfil tiroideo, función de hígado y riñón, nivel de vitamina B12 y los paneles que piden los trámites de trabajo, escuela o inmigración.

## ¿Tengo que venir en ayunas?

Para glucosa en ayunas y perfil de lípidos, sí: entre 8 y 12 horas sin comer. El A1C, la biometría y el perfil tiroideo no lo necesitan. El agua sí se puede tomar, y de hecho ayuda a que la toma de muestra sea más fácil. Si tomas medicamento diario, pregunta antes de suspenderlo.

## ¿Cuánto tardan los resultados?

En la mayoría de los casos salen el mismo día y te los explicamos al entregarlos: qué valor está fuera de rango, si conviene repetir el estudio y cuál es el siguiente paso. Si hace falta tratamiento, se empieza en la misma visita.

## ¿Cansancio o poca energía?

Antes de comprar vitaminas a ciegas, conviene medir. La deficiencia de vitamina B12 da fatiga, hormigueo en manos y pies y falta de concentración, y se confunde con estrés. Mira la [promoción de examen general de sangre más inyección de B12](/promociones) o lee la [guía del laboratorio](/blog/laboratorio-clinico-pasadena-analisis-sangre).

## ¿Puedo pedir un estudio sin consulta?

Sí, puedes pedir el panel que ya sabes que necesitas. Si el resultado sale alterado, lo lógico es pasar a consulta para interpretarlo con tus síntomas y decidir el tratamiento, y eso se puede hacer el mismo día.

${WHY_ES}

${PAYMENT_ES}

${AREAS_ES}`,
    longDescriptionEn: `The lab is inside the clinic: your sample is drawn on the spot, with no appointment, and we explain the results in Spanish, without jargon. If you have never been here, we explain [how a visit works](/en/blog/bienvenidos-clinica-hispana-nueva-salud).

## Which tests do you run?

Complete blood count, metabolic panel, hemoglobin A1C, lipid panel, thyroid panel, liver and kidney function, vitamin B12 level, and the panels required for work, school or immigration paperwork.

## Do I need to fast?

For fasting glucose and the lipid panel, yes: 8 to 12 hours without food. A1C, the blood count and the thyroid panel do not require it. Water is fine, and it actually makes the draw easier. If you take daily medication, ask before skipping a dose.

## How long do results take?

In most cases they are ready the same day and we go through them with you: which value is out of range, whether the test should be repeated and what the next step is. If treatment is needed, it starts during the same visit.

## Tired or low on energy?

Before buying vitamins blindly, it is worth measuring. Vitamin B12 deficiency causes fatigue, tingling in hands and feet and trouble concentrating, and it gets mistaken for stress. See the [blood panel plus B12 injection promotion](/en/promociones) or read our [lab guide](/en/blog/laboratorio-clinico-pasadena-analisis-sangre).

## Can I order a test without a visit?

Yes, you can request the panel you already know you need. If the result comes back abnormal, the logical next step is a visit to interpret it alongside your symptoms and decide on treatment, and that can happen the same day.

${WHY_EN}

${PAYMENT_EN}

${AREAS_EN}`,
  },
  {
    slug: "infecciones-urinarias",
    order: 12,
    category: "tratamientos",
    icon: "Droplet",
    highlighted: true,
    title: "Urología: Infecciones Urinarias, Vejiga y Examen de Orina",
    titleEn: "Urology: Urinary Infections, Bladder Care & Urinalysis",
    shortDescription:
      "Urología en español: examen de orina, infecciones urinarias con tratamiento el mismo día y vejiga hiperactiva.",
    shortDescriptionEn:
      "Urology care in Spanish: urinalysis, same-day urinary infection treatment and overactive bladder.",
    description:
      "Urología en español en Pasadena, TX: examen de orina, infecciones urinarias, vejiga hiperactiva y escapes de orina. Sin cita y sin seguro.",
    descriptionEn:
      "Urology care in Spanish in Pasadena, TX: urinalysis, urinary infections, overactive bladder and urine leaks. Walk-in, no insurance needed.",
    keywords: [
      "examen de orina pasadena",
      "infeccion urinaria pasadena",
      "infeccion urinaria cerca de mi pasadena",
      "tratamiento infeccion urinaria pasadena",
      "doctor infeccion de orina pasadena",
      "urologia en español pasadena",
      "vejiga hiperactiva pasadena",
    ],
    keywordsEn: [
      "urinalysis pasadena",
      "urinary tract infection pasadena",
      "uti clinic near me pasadena",
      "uti treatment pasadena",
      "uti doctor pasadena",
      "urology in spanish pasadena",
      "overactive bladder pasadena",
    ],
    features: [
      "Examen de orina en la clínica",
      "Diagnóstico de infección urinaria",
      "Tratamiento el mismo día",
      "Vejiga hiperactiva y escapes de orina",
      "Atención sin cita en español",
      "Consulta de urología en un espacio confidencial",
    ],
    featuresEn: [
      "In-clinic urinalysis",
      "Diagnosis of urinary infection",
      "Same-day treatment",
      "Overactive bladder and urine leaks",
      "Walk-in care in Spanish",
      "Urology visit in a confidential space",
    ],
    longDescription: `En la consulta de urología vemos las infecciones urinarias, la vejiga hiperactiva y los escapes de orina, en español y sin necesidad de seguro; puedes llegar sin cita o llamar para agendarla. El examen de orina se hace en la clínica, sin cita, y si hay infección sales con tu tratamiento el mismo día, con las indicaciones en español. Si además hace falta un cultivo, ese resultado tarda unos días.

## ¿Cómo sé que es infección urinaria?

Ardor al orinar, ganas de ir al baño cada rato con poca cantidad, orina turbia o con olor fuerte y molestia en la parte baja del abdomen. Con fiebre, escalofríos o dolor en la espalda baja, la cosa cambia: puede haber llegado al riñón y eso se revisa ese mismo día.

## ¿Qué se hace en la visita?

Examen general de orina y, según el caso, cultivo para saber qué bacteria es. Se revisan tus síntomas y antecedentes, porque no todas las infecciones se tratan igual: influyen el embarazo, la diabetes y si has tenido infecciones repetidas.

## ¿Por qué se repiten tanto?

Por tratamientos cortados a la mitad, por poca agua, por aguantarse las ganas muchas horas y, en algunas mujeres, por la etapa de la menopausia. Si te pasa tres o más veces al año, conviene estudiarlo, no solo tratarlo otra vez.

## ¿Qué ayuda mientras tanto?

Tomar más agua y no aguantarse. Lo que no ayuda: automedicarse con antibióticos sobrantes de otra ocasión, porque enmascara los síntomas y complica el cultivo.

## ¿Necesito cultivo o basta con el examen de orina?

El examen general basta en la mayoría de los casos sencillos. El cultivo se pide cuando la infección se repite, cuando el tratamiento anterior no funcionó, en el embarazo o si hay fiebre: sirve para saber qué bacteria es y cuál es el tratamiento que sí le hace efecto.

## Clínica de urología en español

En la clínica de urología de Nueva Salud Michoacana la consulta de urología es en español, en un espacio cómodo, seguro y confidencial, con el equipo hispano de la clínica:

- **Examen de urología** y problemas urológicos: infecciones, ardor al orinar, vejiga hiperactiva
- **Servicios médicos accesibles:** sin seguro, sin problema
- **Agenda tu cita** o llámanos ahora; también sin cita

## ¿Atienden la vejiga hiperactiva y los escapes de orina?

Sí. Las ganas urgentes que no dan tiempo de llegar al baño, levantarse varias veces en la noche a orinar o perder unas gotas al toser, reír o cargar algo pesado se valoran en esta misma consulta. Primero el examen de orina descarta una infección; después se repasan tus medicamentos, cuánta agua, café o refresco tomas al día y, en los hombres, la próstata con el [antígeno prostático (PSA)](/services/salud-hombre). Con eso te indicamos el tratamiento y los cambios de hábitos que ayudan, y lo que te receten lo compras en la farmacia de la clínica antes de irte.

## ¿Puede ser otra cosa y no una infección?

Sí. El ardor al orinar también aparece con infecciones de transmisión sexual, irritación o problemas de próstata en los hombres. Por eso se revisan tus síntomas antes de tratar, y si el examen sale limpio se busca la causa real en vez de repetir antibiótico.

${WHY_ES}

${PAYMENT_ES}

${AREAS_ES}`,
    longDescriptionEn: `Our urology visit covers urinary infections, overactive bladder and urine leaks, in Spanish and with no insurance needed; you can walk in or call to book. The urine test is done at the clinic, walk-in, and if there is an infection you leave with your treatment the same day, with instructions in Spanish. If a culture is also needed, that result takes a few days.

## How do I know it is a urinary infection?

Burning when you urinate, constant urges with little output, cloudy or strong-smelling urine and discomfort in the lower abdomen. With fever, chills or lower back pain it is different: it may have reached the kidney, and that gets checked the same day.

## What happens during the visit?

A general urinalysis and, depending on the case, a culture to identify the bacteria. Your symptoms and history are reviewed, because not every infection is treated the same: pregnancy, diabetes and repeated infections all matter.

## Why do they keep coming back?

Treatments stopped halfway, not drinking enough water, holding it for hours and, for some women, the menopausal stage. If it happens three or more times a year, it is worth investigating rather than simply treating again.

## What helps in the meantime?

Drinking more water and not holding it. What does not help: self-medicating with leftover antibiotics from another occasion, because it masks symptoms and complicates the culture.

## Do I need a culture or is a urinalysis enough?

A general urinalysis is enough in most straightforward cases. A culture is ordered when the infection keeps returning, when previous treatment did not work, in pregnancy or with fever: it identifies which bacteria it is and which treatment actually works on it.

## Urology clinic in Spanish

At the Nueva Salud Michoacana urology clinic, the urology visit is in Spanish or English, in a comfortable, safe and confidential space, with the clinic's Hispanic team:

- **Urology exam** and urological problems: infections, burning when urinating, overactive bladder
- **Affordable medical services:** no insurance, no problem
- **Book your appointment** or call us now; walk-ins welcome too

## Do you treat overactive bladder and urine leaks?

Yes. Sudden urges that don't give you time to reach the bathroom, getting up several times a night to urinate, or losing a few drops when you cough, laugh or lift something heavy are assessed in this same visit. A urine test rules out an infection first; then we go over your medications, how much water, coffee or soda you drink each day and, for men, the prostate with a [PSA test](/en/services/salud-hombre). From there we set out the treatment and the habit changes that help, and whatever is prescribed you can buy at the clinic pharmacy before you leave.

## Could it be something other than an infection?

Yes. Burning when urinating also comes with sexually transmitted infections, irritation, or prostate problems in men. That is why your symptoms are reviewed before treating, and if the test is clean we look for the real cause instead of repeating antibiotics.

${WHY_EN}

${PAYMENT_EN}

${AREAS_EN}`,
  },
  {
    slug: "examen-heces",
    order: 13,
    category: "laboratorio",
    icon: "TestTubes",
    title: "Exámenes de Heces Fecales",
    titleEn: "Stool Tests",
    shortDescription:
      "Exámenes de heces fecales en Spencer Hwy, Pasadena. Detección de parásitos e infecciones.",
    shortDescriptionEn:
      "Stool tests on Spencer Hwy, Pasadena. Detection of parasites and infections.",
    description:
      "Exámenes de heces fecales en Spencer Hwy, Pasadena. Detección de parásitos e infecciones.",
    descriptionEn:
      "Stool tests on Spencer Hwy, Pasadena. Detection of parasites and infections.",
    keywords: [
      "examen de heces pasadena",
      "analisis de heces fecales pasadena",
      "examen de parasitos pasadena",
      "laboratorio heces pasadena",
    ],
    keywordsEn: [
      "stool test pasadena",
      "stool analysis pasadena",
      "parasite test pasadena",
      "stool lab pasadena",
    ],
    features: [
      "Análisis de heces fecales",
      "Detección de parásitos e infecciones",
      "Evaluación de síntomas digestivos",
      "Resultados explicados en español",
    ],
    featuresEn: [
      "Stool analysis",
      "Detection of parasites and infections",
      "Digestive symptom evaluation",
      "Results explained in Spanish",
    ],
    longDescription: `El examen de heces busca la causa de las molestias digestivas que no se van: parásitos, infecciones intestinales o sangre que no se ve a simple vista. La muestra se entrega en la clínica y los resultados se explican en español.

## ¿Cuándo conviene hacerlo?

Diarrea de más de unos días, dolor o inflamación después de comer, gases y retortijones constantes, evacuaciones con moco o sangre, o pérdida de peso sin explicación. También cuando varios miembros de la familia tienen lo mismo al mismo tiempo.

## ¿Cómo se recoge la muestra?

Te damos el frasco y las indicaciones. La muestra no debe mezclarse con orina ni con agua del inodoro, y se entrega lo antes posible. Si el estudio busca parásitos, a veces se piden tres muestras de días distintos, porque no siempre aparecen en la primera.

## ¿Qué se busca?

Parásitos y sus huevecillos, bacterias que causan infección intestinal, grasa en exceso que sugiere mala absorción y sangre oculta, que es la prueba que se usa como tamizaje de problemas del colon a partir de los 45 años.

## ¿Y después del resultado?

Si hay parásitos o infección, el tratamiento se indica en la clínica y se explica cómo evitar que se repita en casa. Si el estudio sale normal pero los síntomas siguen, el paso lógico es [laboratorio de sangre](/services/examenes-sangre) o una referencia para estudio del colon.

## ¿Hay que dejar algún medicamento antes?

Algunos antiácidos, antibióticos y antidiarreicos alteran el resultado. No los suspendas por tu cuenta: dinos qué tomas y te decimos si conviene esperar unos días o hacer el estudio igual.

${WHY_ES}

${PAYMENT_ES}

${AREAS_ES}`,
    longDescriptionEn: `A stool test looks for the cause of digestive problems that will not go away: parasites, intestinal infections or blood you cannot see. The sample is dropped off at the clinic and results are explained in Spanish.

## When is it worth doing?

Diarrhea lasting more than a few days, pain or bloating after meals, constant gas and cramping, stools with mucus or blood, or unexplained weight loss. Also when several people in the household have the same thing at the same time.

## How is the sample collected?

We give you the container and the instructions. The sample must not mix with urine or toilet water, and it should be dropped off as soon as possible. When the test is looking for parasites, three samples from different days are sometimes requested, because they do not always show up in the first one.

## What does it look for?

Parasites and their eggs, bacteria that cause intestinal infection, excess fat that suggests poor absorption, and occult blood, which is the test used to screen for colon problems starting at age 45.

## What happens after the result?

If there are parasites or an infection, treatment is prescribed at the clinic along with advice on keeping it from coming back at home. If the test is normal but symptoms persist, the logical next step is [blood work](/en/services/examenes-sangre) or a referral for a colon study.

## Should I stop any medication first?

Some antacids, antibiotics and antidiarrheals alter the result. Do not stop them on your own: tell us what you take and we will say whether to wait a few days or run the test anyway.

${WHY_EN}

${PAYMENT_EN}

${AREAS_EN}`,
  },
  {
    slug: "prueba-strep",
    order: 14,
    category: "laboratorio",
    icon: "TestTube",
    title: "Prueba de Estreptococo (Strep Test)",
    titleEn: "Strep Test",
    shortDescription:
      "Prueba de estreptococo (strep test) en Spencer Hwy, Pasadena. Resultado rápido y tratamiento. Solo llega; no ocupas cita.",
    shortDescriptionEn:
      "Strep test on Spencer Hwy, Pasadena. Fast result and treatment. Just show up; no appointment necessary.",
    description:
      "Prueba de estreptococo (strep test) en Spencer Hwy, Pasadena. Resultado rápido y tratamiento. Solo llega; no ocupas cita.",
    descriptionEn:
      "Strep test on Spencer Hwy, Pasadena. Fast result and treatment. Just show up; no appointment necessary.",
    keywords: [
      "prueba de estreptococo pasadena",
      "strep test pasadena",
      "prueba de garganta pasadena",
      "dolor de garganta doctor pasadena",
    ],
    keywordsEn: [
      "strep test pasadena",
      "rapid strep test pasadena",
      "sore throat test pasadena",
      "strep throat doctor pasadena",
    ],
    features: [
      "Prueba rápida de estreptococo",
      "Resultado el mismo día",
      "Tratamiento si es positivo",
      "Atención sin cita en español",
    ],
    featuresEn: [
      "Rapid strep test",
      "Same-day result",
      "Treatment if positive",
      "Walk-in care in Spanish",
    ],
    longDescription: `No todo dolor de garganta necesita antibiótico. La prueba rápida de estreptococo lo aclara en minutos con un hisopado, y si sale positiva el tratamiento se indica en la misma visita.

## ¿Cómo sé si puede ser strep?

Las señales típicas son dolor de garganta fuerte y repentino, fiebre, ganglios inflamados en el cuello y placas blancas en las amígdalas, **sin** tos ni mocos. Cuando hay tos, ronquera y moco abundante, lo más probable es un virus, y ahí el antibiótico no ayuda.

## ¿Cómo es la prueba?

Un hisopado rápido en el fondo de la garganta. Da molestia un segundo, no dolor, y el resultado sale en pocos minutos. No hace falta preparación ni ayuno.

## ¿Por qué importa tratarlo?

Porque el estreptococo no tratado puede complicarse, sobre todo en niños y jóvenes, y porque el tratamiento correcto corta el contagio en la casa y en la escuela. Si el resultado es negativo, se trata el dolor de garganta sin antibiótico innecesario.

## ¿Cuándo puedo volver al trabajo o a la escuela?

Con tratamiento, la mayoría deja de contagiar en las primeras 24 horas y se siente mejor pronto. Lo importante es terminar el tratamiento completo aunque la garganta ya no duela, porque cortarlo a la mitad es lo que causa recaídas.

## ¿Y si el resultado es negativo pero sigo mal?

Se trata igual lo que tienes: hay virus que dan dolor de garganta fuerte durante varios días. Si a las 48 horas no mejoras, si te cuesta tragar o abrir la boca, o si aparece fiebre alta otra vez, vuelve para revisarte.

${WHY_ES}

${PAYMENT_ES}

${AREAS_ES}`,
    longDescriptionEn: `Not every sore throat needs an antibiotic. The rapid strep test settles it in minutes with a throat swab, and if it is positive, treatment is prescribed during the same visit.

## How do I know it might be strep?

The typical signs are sudden, severe throat pain, fever, swollen neck glands and white patches on the tonsils, **without** cough or runny nose. When there is cough, hoarseness and heavy mucus, a virus is more likely, and antibiotics will not help.

## What is the test like?

A quick swab at the back of the throat. It is uncomfortable for a second, not painful, and the result comes back within minutes. No preparation or fasting needed.

## Why does treating it matter?

Because untreated strep can lead to complications, especially in children and teens, and because correct treatment stops the spread at home and at school. If the result is negative, the sore throat is treated without an unnecessary antibiotic.

## When can I go back to work or school?

With treatment, most people stop being contagious within the first 24 hours and feel better soon. What matters is finishing the full course even when the throat no longer hurts, because stopping halfway is what causes relapses.

## What if the test is negative but I still feel bad?

What you have is still treated: some viruses cause a severe sore throat for several days. If you are not better in 48 hours, if swallowing or opening your mouth is hard, or if high fever returns, come back to be checked.

${WHY_EN}

${PAYMENT_EN}

${AREAS_EN}`,
  },
  {
    slug: "prueba-tuberculosis",
    order: 15,
    category: "laboratorio",
    icon: "ShieldPlus",
    title: "Examen de Tuberculosis (TB)",
    titleEn: "Tuberculosis (TB) Test",
    shortDescription:
      "Examen de tuberculosis (TB/PPD) en Spencer Hwy, Pasadena. Para trabajo y escuela.",
    shortDescriptionEn:
      "Tuberculosis (TB/PPD) test on Spencer Hwy, Pasadena. For work and school.",
    description:
      "Examen de tuberculosis (TB/PPD) en Spencer Hwy, Pasadena. Para trabajo y escuela.",
    descriptionEn:
      "Tuberculosis (TB/PPD) test on Spencer Hwy, Pasadena. For work and school.",
    keywords: [
      "examen de tuberculosis pasadena",
      "prueba ppd pasadena",
      "prueba de tb pasadena",
      "tb test español pasadena",
    ],
    keywordsEn: [
      "tuberculosis test pasadena",
      "ppd test pasadena",
      "tb test pasadena",
      "tb skin test pasadena",
    ],
    features: [
      "Prueba cutánea de tuberculosis (PPD)",
      "Lectura del resultado",
      "Útil para trabajo y escuela",
      "Atención en español",
    ],
    featuresEn: [
      "Tuberculosis skin test (PPD)",
      "Result reading",
      "Useful for work and school",
      "Care in Spanish",
    ],
    longDescription: `La prueba de tuberculosis se pide para trabajos de salud, escuelas y trámites migratorios. Aquí se aplica, se lee el resultado y se te entrega la documentación con fecha.

## ¿Cómo funciona la prueba de piel (PPD)?

Se inyecta una pequeña cantidad bajo la piel del antebrazo y se forma una burbujita. Tienes que **regresar entre 48 y 72 horas después** para la lectura: se mide el endurecimiento, no el enrojecimiento. Si no vuelves en ese plazo, la prueba no sirve y hay que repetirla.

## ¿Puedo bañarme o taparla?

Sí, puedes mojar el brazo con normalidad. Lo que no hay que hacer es rascar, frotar o poner cremas y curitas sobre la zona, porque altera la lectura.

## ¿Qué significa un resultado positivo?

Que hubo contacto con la bacteria, no necesariamente que tengas tuberculosis activa ni que contagies. El siguiente paso suele ser una radiografía de tórax y una evaluación de síntomas como tos larga, fiebre, sudores de noche o pérdida de peso.

## ¿Sirve para mi trámite de inmigración?

El examen I-693 incluye su propia prueba de tuberculosis, que a partir de los dos años es de sangre (IGRA) según las normas de los CDC. Si estás en ese trámite, conviene hacerlo dentro del [examen de inmigración](/services/examenes-inmigracion) y no por separado.

## ¿Cada cuánto hay que repetirla?

Depende de quién la pide. Muchos empleos de salud y escuelas la piden cada año; otros trámites, una sola vez. Si ya saliste positivo alguna vez, la prueba de piel no se repite: se documenta con el historial y, cuando corresponde, con radiografía.

${WHY_ES}

${PAYMENT_ES}

${AREAS_ES}`,
    longDescriptionEn: `Tuberculosis testing is required for healthcare jobs, schools and immigration paperwork. Here it is placed, read and documented with a date.

## How does the skin test (PPD) work?

A small amount is injected under the skin of the forearm, raising a small bubble. You must **come back 48 to 72 hours later** for the reading: what gets measured is firmness, not redness. If you do not return within that window, the test is void and has to be repeated.

## Can I shower or cover it?

Yes, you can get your arm wet as usual. What you must not do is scratch, rub or apply creams or bandages over the area, because that alters the reading.

## What does a positive result mean?

That there was contact with the bacteria, not necessarily that you have active tuberculosis or that you are contagious. The next step is usually a chest X-ray and an assessment of symptoms such as long-lasting cough, fever, night sweats or weight loss.

## Does it work for my immigration case?

The I-693 exam includes its own tuberculosis test, which for applicants age 2 and older is a blood test (IGRA) under CDC rules. If you are in that process, it is better done within the [immigration exam](/en/services/examenes-inmigracion) rather than separately.

## How often does it need repeating?

It depends who asks for it. Many healthcare jobs and schools require it yearly; other processes only once. If you have ever tested positive, the skin test is not repeated: it is documented with your history and, when appropriate, a chest X-ray.

${WHY_EN}

${PAYMENT_EN}

${AREAS_EN}`,
  },
  {
    slug: "enfermedades-transmision-sexual",
    order: 16,
    category: "laboratorio",
    icon: "ShieldCheck",
    title: "Pruebas de Enfermedades de Transmisión Sexual (STD)",
    titleEn: "Sexually Transmitted Disease (STD) Testing",
    shortDescription:
      "Pruebas de ETS/STD confidenciales en Spencer Hwy, Pasadena. Resultados y tratamiento. Trato cercano en español y precios cómodos.",
    shortDescriptionEn:
      "Confidential STD testing on Spencer Hwy, Pasadena. Results and treatment. Friendly care in Spanish and comfortable prices.",
    description:
      "Pruebas de ETS/STD confidenciales en Spencer Hwy, Pasadena. Resultados y tratamiento. Trato cercano en español y precios cómodos.",
    descriptionEn:
      "Confidential STD testing on Spencer Hwy, Pasadena. Results and treatment. Friendly care in Spanish and comfortable prices.",
    keywords: [
      "prueba std pasadena",
      "examen de transmision sexual pasadena",
      "prueba ets confidencial pasadena",
      "clinica std español pasadena",
    ],
    keywordsEn: [
      "std testing pasadena",
      "std test near me pasadena",
      "confidential std clinic pasadena",
      "sti testing pasadena",
    ],
    features: [
      "Pruebas confidenciales y sin juicios",
      "Evaluación de síntomas y riesgo",
      "Tratamiento disponible",
      "Atención en español",
    ],
    featuresEn: [
      "Confidential, judgment-free testing",
      "Symptom and risk assessment",
      "Treatment available",
      "Care in Spanish",
    ],
    longDescription: `Las pruebas de ETS se hacen aquí de forma confidencial, sin cita y sin seguro. Si el resultado es positivo, el tratamiento se indica en la clínica y se explica qué hacer con tu pareja.

## ¿Cuándo conviene hacerse la prueba?

Después de un contacto de riesgo, si tienes síntomas como ardor al orinar, flujo distinto, llagas o comezón, al empezar una relación nueva, o durante el embarazo. Los CDC recomiendan la prueba anual de clamidia y gonorrea en mujeres sexualmente activas menores de 25 años.

## ¿Cuánto hay que esperar después del contacto?

Cada infección tiene su ventana: unos días para clamidia y gonorrea, semanas para sífilis y VIH. Hacerse la prueba demasiado pronto puede dar un resultado negativo falso, así que en la consulta te decimos cuándo conviene repetirla.

## ¿Muchas infecciones no dan síntomas?

Sí, y ese es el punto. La clamidia y la gonorrea pueden pasar meses en silencio y, sin tratamiento, afectar la fertilidad. Por eso la prueba no es solo para cuando algo duele.

## ¿Es confidencial?

Sí. Tu resultado es tuyo. Se explica en privado y, si hay tratamiento, se te indica ahí mismo junto con la recomendación de que tu pareja también se revise para evitar el rebote de la infección.

## ¿Cuántas visitas hacen falta?

Normalmente una para la muestra y otra corta para el resultado y el tratamiento, si hace falta. Cuando el cuadro es claro y hay síntomas, el tratamiento puede indicarse en la primera visita sin esperar al laboratorio.

${WHY_ES}

${PAYMENT_ES}

${AREAS_ES}`,
    longDescriptionEn: `STD testing is done here confidentially, walk-in and without insurance. If a result is positive, treatment is prescribed at the clinic and we explain what to do about your partner.

## When should I get tested?

After a risky encounter, if you have symptoms such as burning when urinating, unusual discharge, sores or itching, when starting a new relationship, or during pregnancy. The CDC recommends annual chlamydia and gonorrhea screening for sexually active women under 25.

## How long after exposure should I wait?

Each infection has its own window: a few days for chlamydia and gonorrhea, weeks for syphilis and HIV. Testing too early can give a false negative, so at the visit we tell you when it is worth repeating.

## Do many infections have no symptoms?

Yes, and that is the point. Chlamydia and gonorrhea can go months unnoticed and, untreated, affect fertility. That is why testing is not only for when something hurts.

## Is it confidential?

Yes. Your result is yours. It is explained in private and, if treatment is needed, it is prescribed right there, along with the recommendation that your partner get checked too so the infection does not bounce back.

## How many visits does it take?

Usually one for the sample and a short one for the result and treatment, if needed. When the picture is clear and there are symptoms, treatment can be prescribed at the first visit without waiting for the lab. Results are explained in private, and you decide who else you tell.

${WHY_EN}

${PAYMENT_EN}

${AREAS_EN}`,
  },
  {
    slug: "examen-alcohol-drogas",
    order: 17,
    category: "examenes",
    icon: "Beaker",
    title: "Exámenes de Alcohol y Drogas",
    titleEn: "Alcohol & Drug Testing",
    shortDescription:
      "Exámenes de alcohol y drogas en Spencer Hwy, Pasadena. Para empleo y trámites. Solo llega; no ocupas cita.",
    shortDescriptionEn:
      "Alcohol and drug testing on Spencer Hwy, Pasadena. For employment and paperwork. Just show up; no appointment necessary.",
    description:
      "Exámenes de alcohol y drogas en Spencer Hwy, Pasadena. Para empleo y trámites. Solo llega; no ocupas cita.",
    descriptionEn:
      "Alcohol and drug testing on Spencer Hwy, Pasadena. For employment and paperwork. Just show up; no appointment necessary.",
    keywords: [
      "examen de drogas pasadena",
      "prueba de alcohol y drogas pasadena",
      "drug test pasadena español",
      "examen de drogas para trabajo pasadena",
    ],
    keywordsEn: [
      "drug test pasadena",
      "alcohol and drug test pasadena",
      "employment drug test pasadena",
      "drug screening pasadena",
    ],
    features: [
      "Prueba de drogas para empleo",
      "Prueba de alcohol",
      "Proceso rápido",
      "Documentación del resultado",
    ],
    featuresEn: [
      "Drug test for employment",
      "Alcohol test",
      "Fast process",
      "Result documentation",
    ],
    longDescription: `Las pruebas de detección de alcohol y drogas para empleo y trámites se hacen aquí sin cita, con proceso discreto y documentación del resultado con fecha.

## ¿Para qué suelen pedirse?

Para contratación, para revisiones periódicas de la empresa, después de un incidente laboral o como requisito de un trámite. Trae el formato que te dio tu empleador, si lo tienes, y así el resultado se documenta como te lo piden.

## ¿Cómo es la prueba?

Lo habitual es una muestra de orina en un área privada, con el registro de la cadena de custodia cuando el trámite lo exige. Toma pocos minutos y el resultado se entrega por escrito.

## ¿Qué debo decir antes de la prueba?

Los medicamentos que tomas, incluidos los recetados y los de venta libre, porque algunos pueden afectar la interpretación del resultado. Decirlo antes evita explicaciones incómodas después.

## ¿Es confidencial?

El resultado se maneja con discreción y se entrega según el formato que corresponda a tu trámite o a tu empleador. Si vienes por un [examen DOT](/services/examen-dot) o un [chequeo laboral](/services/examen-fisico-escolar), se puede resolver todo en la misma visita.

## ¿Cuánto tarda y cuándo tengo el papel?

La toma de muestra lleva unos minutos y el resultado se entrega por escrito con fecha. Si tu empleador pide un formato concreto o un envío al laboratorio, dilo al llegar: cambia el procedimiento y conviene saberlo antes de empezar, no después.

## ¿Qué conviene saber antes de venir?

Trae tu identificación y llega hidratado, porque sin muestra suficiente hay que esperar. No hace falta ayuno. Si el examen es parte de un proceso de contratación con fecha límite, ven temprano: a última hora del día la sala está más llena y el papeleo se retrasa.

${WHY_ES}

${PAYMENT_ES}

${AREAS_ES}`,
    longDescriptionEn: `Alcohol and drug screening for employment and paperwork is done here walk-in, with a discreet process and dated written documentation of the result.

## What are they usually required for?

Hiring, periodic company checks, after a workplace incident, or as a requirement for paperwork. Bring the form your employer gave you, if you have one, so the result is documented the way they ask.

## What is the test like?

Usually a urine sample in a private area, with chain-of-custody records when the process requires it. It takes a few minutes and the result is provided in writing.

## What should I disclose beforehand?

The medications you take, prescription and over-the-counter, because some can affect how a result is interpreted. Saying so up front avoids awkward explanations later.

## Is it confidential?

The result is handled discreetly and provided in the format your process or employer requires. If you are here for a [DOT exam](/en/services/examen-dot) or a [workplace physical](/en/services/examen-fisico-escolar), it can all be handled in the same visit.

## How long does it take and when do I get the paperwork?

Sample collection takes a few minutes and the result is provided in writing with a date. If your employer requires a specific format or a send-out to a lab, say so when you arrive: it changes the procedure, and that is better known before starting than after.

## What should I know before coming?

Bring your ID and arrive hydrated, because without enough sample you have to wait. No fasting needed. If the test is part of a hiring process with a deadline, come early: late in the day the waiting room is fuller and paperwork takes longer.

${WHY_EN}

${PAYMENT_EN}

${AREAS_EN}`,
  },
  {
    slug: "electrocardiograma",
    order: 18,
    category: "laboratorio",
    icon: "HeartPulse",
    title: "Electrocardiograma (EKG)",
    titleEn: "Electrocardiogram (EKG)",
    shortDescription:
      "Electrocardiograma EKG en Spencer Hwy, Pasadena, rápido y sin dolor. Resultados y atención. Trato cercano en español y precios cómodos.",
    shortDescriptionEn:
      "Electrocardiogram EKG on Spencer Hwy, Pasadena, fast and painless. Results and care. Friendly care in Spanish and comfortable prices.",
    description:
      "Electrocardiograma EKG en Spencer Hwy, Pasadena, rápido y sin dolor. Resultados y atención. Trato cercano en español y precios cómodos.",
    descriptionEn:
      "Electrocardiogram EKG on Spencer Hwy, Pasadena, fast and painless. Results and care. Friendly care in Spanish and comfortable prices.",
    keywords: [
      "electrocardiograma pasadena",
      "ekg pasadena español",
      "examen del corazon pasadena",
      "ecg pasadena",
    ],
    keywordsEn: [
      "electrocardiogram pasadena",
      "ekg pasadena",
      "heart test pasadena",
      "ecg pasadena spanish",
    ],
    features: [
      "Estudio rápido y sin dolor",
      "Evaluación del ritmo cardiaco",
      "Útil para exámenes médicos",
      "Resultados en español",
    ],
    featuresEn: [
      "Fast and painless test",
      "Heart-rhythm evaluation",
      "Useful for medical exams",
      "Results in Spanish",
    ],
    longDescription: `El electrocardiograma registra la actividad eléctrica del corazón en unos minutos, sin dolor y sin preparación. Se hace en la clínica y el personal médico lo interpreta ahí mismo.

## ¿Cómo es el estudio?

Te acuestas, se colocan diez electrodos adhesivos en el pecho, los brazos y las piernas, y el equipo registra el trazo mientras respiras normal. Dura unos cinco minutos. No se aplica corriente: el aparato solo escucha la señal que tu corazón ya produce.

## ¿Para qué sirve?

Para revisar el ritmo (si va rápido, lento o irregular), detectar señales de daño previo y evaluar síntomas como palpitaciones, mareo, falta de aire o dolor de pecho al esfuerzo. También se pide como parte de exámenes de trabajo, de deporte o previos a una cirugía.

## ¿Qué no detecta?

Un EKG normal no descarta todo. Muchas arritmias van y vienen, y algunas obstrucciones de las arterias no se ven en reposo. Por eso se interpreta junto con tus síntomas, tu presión y tu laboratorio, con referencia al especialista cuando el resultado lo requiere.

## ¿Cuándo hay que ir a urgencias en vez de hacerse un EKG?

Si tienes dolor de pecho ahora mismo, sobre todo con sudor frío, falta de aire o dolor que baja al brazo o la mandíbula, no vengas en carro a la clínica: llama al 911. Ahí cada minuto cuenta.

## ¿Necesito una orden médica para hacérmelo?

No. Puedes pedirlo directamente si tu trabajo, tu deporte o una cirugía lo requieren, y también se hace dentro de una consulta cuando los síntomas lo justifican. En los dos casos te entregamos el trazo y su interpretación.

${WHY_ES}

${PAYMENT_ES}

${AREAS_ES}`,
    longDescriptionEn: `An electrocardiogram records your heart's electrical activity in a few minutes, painlessly and with no preparation. It is done at the clinic and interpreted on site by medical staff.

## What is the test like?

You lie down, ten adhesive electrodes are placed on your chest, arms and legs, and the machine records the tracing while you breathe normally. It takes about five minutes. No current is applied: the device only listens to the signal your heart already produces.

## What is it for?

To check rhythm (fast, slow or irregular), detect signs of previous damage and evaluate symptoms such as palpitations, dizziness, shortness of breath or chest pain on exertion. It is also requested as part of work, sports or pre-surgical exams.

## What does it not detect?

A normal EKG does not rule out everything. Many arrhythmias come and go, and some artery blockages do not show at rest. That is why it is read alongside your symptoms, blood pressure and lab work, with a specialist referral when results call for it.

## When should I go to the ER instead?

If you have chest pain right now, especially with cold sweats, shortness of breath or pain radiating to the arm or jaw, do not drive to the clinic: call 911. Minutes matter there.

## Do I need a doctor's order?

No. You can request it directly if your job, your sport or an upcoming surgery requires it, and it is also done within a visit when symptoms justify it. In both cases you get the tracing and its interpretation.

${WHY_EN}

${PAYMENT_EN}

${AREAS_EN}`,
  },
  {
    slug: "ultrasonido",
    order: 19,
    category: "laboratorio",
    icon: "ScanLine",
    title: "Ultrasonido y Ecografía",
    titleEn: "Ultrasound & Sonography",
    shortDescription:
      "Ultrasonido y ecografía en Spencer Hwy, Pasadena: abdominal, pélvico y de embarazo. Solo llega; no ocupas cita.",
    shortDescriptionEn:
      "Ultrasound and sonography on Spencer Hwy, Pasadena: abdominal, pelvic and pregnancy. Just show up; no appointment necessary.",
    description:
      "Ultrasonido y ecografía en Spencer Hwy, Pasadena: abdominal, pélvico y de embarazo. Solo llega; no ocupas cita.",
    descriptionEn:
      "Ultrasound and sonography on Spencer Hwy, Pasadena: abdominal, pelvic and pregnancy. Just show up; no appointment necessary.",
    keywords: [
      "ultrasonido pasadena",
      "ecografia pasadena español",
      "ultrasonido de embarazo pasadena",
      "sonograma pasadena",
    ],
    keywordsEn: [
      "ultrasound pasadena",
      "sonogram pasadena",
      "pregnancy ultrasound pasadena",
      "abdominal ultrasound pasadena",
    ],
    features: [
      "Ultrasonido abdominal y pélvico",
      "Ultrasonido de embarazo",
      "Equipo moderno",
      "Atención en español",
    ],
    featuresEn: [
      "Abdominal and pelvic ultrasound",
      "Pregnancy ultrasound",
      "Modern equipment",
      "Care in Spanish",
    ],
    longDescription: `El ultrasonido usa ondas de sonido, no radiación, así que es seguro incluso en el embarazo. Se hace en la clínica, sin cita, y el personal te explica en español qué se está viendo.

## ¿Qué estudios se hacen?

Abdominal (hígado, vesícula, riñones, páncreas y bazo), pélvico, de embarazo para control y seguimiento, de tiroides y de tejidos blandos cuando hay un bulto o una zona inflamada que hay que revisar.

## ¿Cómo me preparo?

Para el abdominal, entre 6 y 8 horas sin comer, porque la comida y el gas tapan la vista de la vesícula. Para el pélvico y algunos de embarazo, al contrario: hay que llegar con la vejiga llena, tomando agua una hora antes y sin ir al baño.

## ¿Duele o es incómodo?

No duele. Se aplica un gel frío y se desliza el transductor sobre la piel; si la zona está inflamada puede haber algo de molestia al presionar. El estudio dura entre 15 y 30 minutos según lo que se revise.

## ¿Cuándo tengo el resultado?

Se revisa y se te explica qué se vio. Si el hallazgo requiere otro estudio o un especialista, se orienta la referencia y te decimos con claridad cuál es el siguiente paso.

## ¿Sirve para saber las semanas de embarazo?

Sí. El ultrasonido de embarazo ayuda a calcular las semanas y a confirmar que todo va en orden. Aquí hacemos el estudio y, como el control prenatal completo no se lleva en la clínica, se orienta la referencia para continuarlo.

## ¿Puede ver piedras en la vesícula o el riñón?

Es uno de sus usos más frecuentes, junto con revisar hígado, bazo, páncreas y vejiga. Si el estudio encuentra algo que necesita cirugía o un especialista, te explicamos qué se vio y cuál es el siguiente paso.

${WHY_ES}

${PAYMENT_ES}

${AREAS_ES}`,
    longDescriptionEn: `Ultrasound uses sound waves, not radiation, so it is safe even in pregnancy. It is done at the clinic, walk-in, and staff explain in Spanish what is being seen.

## Which studies do you perform?

Abdominal (liver, gallbladder, kidneys, pancreas and spleen), pelvic, pregnancy scans for monitoring and follow-up, thyroid, and soft tissue when there is a lump or a swollen area to check.

## How do I prepare?

For an abdominal scan, 6 to 8 hours without food, because food and gas block the view of the gallbladder. For pelvic and some pregnancy scans it is the opposite: arrive with a full bladder, drinking water an hour before and not using the restroom.

## Does it hurt?

No. Cold gel is applied and the probe slides over the skin; if the area is inflamed there may be some discomfort with pressure. The study takes 15 to 30 minutes depending on what is being reviewed.

## When do I get the result?

It is reviewed and explained to you. If the finding calls for another study or a specialist, we guide the referral and tell you clearly what the next step is.

## Can it tell how many weeks pregnant I am?

Yes. A pregnancy ultrasound helps estimate the weeks and confirm things are on track. We perform the study, and since full prenatal care is not provided at the clinic, we guide the referral to continue it.

## Can it show gallstones or kidney stones?

That is one of its most common uses, along with checking liver, spleen, pancreas and bladder. If the study finds something that needs surgery or a specialist, we explain what was seen and what comes next.

${WHY_EN}

${PAYMENT_EN}

${AREAS_EN}`,
  },
  {
    slug: "examen-dot",
    order: 20,
    category: "examenes",
    icon: "Truck",
    highlighted: true,
    title: "Examen Físico DOT - Licencia CDL",
    titleEn: "DOT Physical Exam - CDL License",
    shortDescription:
      "DOT physical cerca de ti en Spencer Hwy, Pasadena, TX: examen físico DOT para tu licencia CDL, en español o en inglés y sin cita. Con precios accesibles.",
    shortDescriptionEn:
      "Looking for a DOT physical near you? Walk-in DOT physical exam on Spencer Hwy in Pasadena, TX for your CDL license, in English or Spanish. Affordable pricing.",
    description:
      "DOT physical cerca de ti en Spencer Hwy, Pasadena, TX: examen físico DOT para tu licencia CDL, en español o en inglés y sin cita. Con precios accesibles.",
    descriptionEn:
      "Looking for a DOT physical near you? Walk-in DOT physical exam on Spencer Hwy in Pasadena, TX for your CDL license, in English or Spanish. Affordable pricing.",
    keywords: [
      "examen dot pasadena",
      "examen fisico dot pasadena español",
      "examen cdl pasadena",
      "dot physical pasadena español",
    ],
    keywordsEn: [
      "dot physical pasadena",
      "dot exam pasadena",
      "cdl physical pasadena",
      "dot medical exam pasadena",
    ],
    features: [
      "Certificado DOT al terminar el examen",
      "Para licencia CDL",
      "Proceso rápido",
      "Atención en español",
    ],
    featuresEn: [
      "DOT certificate when the exam is done",
      "For CDL license",
      "Fast process",
      "Care in Spanish",
    ],
    longDescription: `El examen físico DOT certifica que puedes manejar un vehículo comercial con seguridad. En la Michoacana lo hacemos sin cita, en español, y sales con tu certificado si no queda nada pendiente.

## ¿Qué se revisa?

Visión (20/40 en cada ojo, con lentes si los usas), audición, presión arterial, análisis de orina, corazón y pulmones, columna y movilidad, más tu historial de medicamentos y condiciones como diabetes, apnea del sueño o cirugías recientes.

## ¿Qué debo traer?

Identificación con foto, tu CDL o el permiso, lentes o aparatos auditivos, la lista de tus medicamentos y, si aplican, el formulario de insulina llenado por tu médico o el reporte de uso del CPAP de los últimos 90 días. Sin esos papeles el certificado se retrasa.

## ¿Cuánto dura el certificado?

Hasta 24 meses. Si tu presión está alta o llevas control de una condición crónica, puede salir por 12 meses o menos, para revisarte antes. La presión es el motivo más común de un certificado corto: evita café y cigarro antes de la cita y ven descansado.

## ¿Y si algo sale mal ese día?

Aquí mismo tienes [laboratorio](/services/examenes-sangre) y [control de presión, diabetes y colesterol](/services/condiciones-cronicas), así que se puede empezar a resolver en la misma visita en vez de mandarte a otro lugar. Si quieres prepararte, lee la [guía del examen DOT](/blog/examen-dot-cdl-camioneros-pasadena).

## ¿Hacen también el examen para otras licencias?

Además del DOT hacemos exámenes físicos de empleo y las pruebas de alcohol y drogas que pidan muchas empresas de transporte. Si tu empleador te dio un formato propio, tráelo y lo llenamos en la misma visita.

${WHY_ES}

${PAYMENT_ES}

${AREAS_ES}`,
    longDescriptionEn: `The DOT physical certifies that you can operate a commercial vehicle safely. At La Michoacana we do it walk-in, in Spanish, and you leave with your certificate if nothing is left pending.

## What gets checked?

Vision (20/40 in each eye, with glasses if you wear them), hearing, blood pressure, urinalysis, heart and lungs, spine and mobility, plus your history of medications and conditions such as diabetes, sleep apnea or recent surgery.

## What should I bring?

Photo ID, your CDL or permit, glasses or hearing aids, your medication list and, if they apply, the insulin form completed by your provider or your CPAP compliance report for the last 90 days. Without those papers the certificate gets delayed.

## How long is the certificate good for?

Up to 24 months. If your blood pressure is high or you are managing a chronic condition, it may be issued for 12 months or less so you get rechecked sooner. Blood pressure is the most common reason for a short certificate: skip coffee and cigarettes before the visit and come rested.

## What if something comes up that day?

We have [lab work](/en/services/examenes-sangre) and [blood pressure, diabetes and cholesterol care](/en/services/condiciones-cronicas) right here, so it can be addressed in the same visit instead of sending you somewhere else. To prepare, read our [DOT exam guide](/en/blog/examen-dot-cdl-camioneros-pasadena).

## Do you handle exams for other licenses?

Besides the DOT, we do employment physicals and the alcohol and drug screening many transport companies require. If your employer gave you their own form, bring it and we complete it during the same visit.

${WHY_EN}

${PAYMENT_EN}

${AREAS_EN}`,
  },
  {
    slug: "examenes-inmigracion",
    order: 21,
    category: "examenes",
    icon: "ClipboardCheck",
    title: "Examen Médico de Inmigración I-693",
    titleEn: "Immigration Medical Exam I-693",
    shortDescription:
      "Examen médico de inmigración I-693 en Spencer Hwy, Pasadena con médico autorizado por USCIS. Vacunas y formulario sellado.",
    shortDescriptionEn:
      "I-693 immigration medical exam on Spencer Hwy, Pasadena with a USCIS-authorized physician. Vaccines and sealed form.",
    description:
      "Examen médico de inmigración I-693 en Spencer Hwy, Pasadena con médico autorizado por USCIS. Vacunas y formulario sellado.",
    descriptionEn:
      "I-693 immigration medical exam on Spencer Hwy, Pasadena with a USCIS-authorized physician. Vaccines and sealed form.",
    keywords: [
      "examen de inmigracion pasadena",
      "examen medico i-693 pasadena",
      "civil surgeon pasadena español",
      "medico autorizado uscis pasadena",
    ],
    keywordsEn: [
      "immigration medical exam pasadena",
      "i-693 exam pasadena",
      "civil surgeon pasadena",
      "uscis authorized doctor pasadena",
    ],
    features: [
      "Médico autorizado (civil surgeon)",
      "Formulario I-693 sellado",
      "Vacunas requeridas disponibles",
      "Proceso explicado en español",
    ],
    featuresEn: [
      "Authorized civil surgeon",
      "Sealed Form I-693",
      "Required vaccines available",
      "Process explained in Spanish",
    ],
    longDescription: `Somos civil surgeon autorizado por USCIS: hacemos el examen médico de inmigración completo, con laboratorio y vacunas en el mismo lugar, y te entregamos el Formulario I-693 en su sobre sellado.

## ¿Qué revisa el examen?

Cuatro cosas: enfermedades transmisibles de importancia para la salud pública, vacunas exigidas, trastornos con comportamiento peligroso y consumo de drogas. Tener diabetes, presión alta o sobrepeso no afecta tu trámite.

## ¿Qué debo traer?

Identificación con foto, tu cartilla de vacunas (aunque sea de tu país y en español), la lista de tus medicamentos, resultados previos de tuberculosis si los tienes y el aviso de USCIS de tu caso. Sin cartilla se repiten dosis que ya tenías.

## ¿Cuánto dura y cuándo sale?

La visita suele tomar menos de una hora. Si la prueba de tuberculosis sale positiva, sigue una radiografía y el proceso se alarga unos días. Algunas vacunas necesitan una segunda dosis: pregunta desde el primer día si tu esquema la requiere.

## ¿El formulario caduca?

Desde 2024, el I-693 firmado no tiene fecha de vencimiento mientras esté bien llenado. No abras el sobre: si llega abierto, USCIS puede rechazarlo. Si quieres prepararte, lee la [guía del examen I-693](/blog/guia-examen-medico-inmigracion-i693-pasadena).

## ¿Puedo traer a mi familia el mismo día?

Sí, y conviene: si varios miembros del caso necesitan el examen, hacerlo en la misma visita ahorra viajes y permite revisar juntas las cartillas de vacunación. Cada persona recibe su propio sobre sellado, a su nombre.

## ¿Qué pasa si vivo con una enfermedad crónica?

No afecta tu caso. La diabetes, la presión alta o el asma se anotan como parte de tu historial, sin más. Lo que sí revisa USCIS son las enfermedades transmisibles de importancia para la salud pública, las vacunas exigidas y el consumo de drogas.

${WHY_ES}

${PAYMENT_ES}

${AREAS_ES}`,
    longDescriptionEn: `We are a USCIS-authorized civil surgeon: we perform the full immigration medical exam, with lab work and vaccines in the same place, and hand you Form I-693 in its sealed envelope.

## What does the exam check?

Four things: communicable diseases of public health significance, required vaccines, disorders with harmful behavior and drug use. Having diabetes, high blood pressure or extra weight does not affect your case.

## What should I bring?

Photo ID, your vaccination record (even if it is from your home country and in Spanish), your medication list, previous tuberculosis results if you have them and the USCIS notice for your case. Without the record, doses you already had get repeated.

## How long does it take?

The visit usually takes under an hour. If the tuberculosis test is positive, a chest X-ray follows and the process stretches a few days. Some vaccines need a second dose: ask on day one whether your schedule requires it.

## Does the form expire?

Since 2024, the signed I-693 has no expiration date as long as it is properly completed. Do not open the envelope: if it arrives open, USCIS can reject it. To prepare, read our [I-693 exam guide](/en/blog/guia-examen-medico-inmigracion-i693-pasadena).

## Can I bring my family the same day?

Yes, and it helps: if several people in the case need the exam, doing it in one visit saves trips and lets us review vaccination records together. Each person gets their own sealed envelope, in their name.

## What if I live with a chronic condition?

It does not affect your case. Diabetes, high blood pressure or asthma are recorded as part of your history, nothing more. What USCIS reviews is communicable diseases of public health significance, required vaccines and drug use.

${WHY_EN}

${PAYMENT_EN}

${AREAS_EN}`,
  },
  {
    slug: "vacunas",
    order: 22,
    category: "tratamientos",
    icon: "Syringe",
    title: "Vacunas contra la Influenza y Toxoide Tetánico",
    titleEn: "Flu and Tetanus (Tdap) Vaccines",
    shortDescription:
      "Vacunas de flu y toxoide tetánico en Spencer Hwy, Pasadena. Aplicación por personal médico.",
    shortDescriptionEn:
      "Flu and tetanus vaccines on Spencer Hwy, Pasadena. Administered by medical staff.",
    description:
      "Vacunas de flu y toxoide tetánico en Spencer Hwy, Pasadena. Aplicación por personal médico.",
    descriptionEn:
      "Flu and tetanus vaccines on Spencer Hwy, Pasadena. Administered by medical staff.",
    keywords: [
      "vacuna de la flu pasadena",
      "vacuna contra la influenza pasadena",
      "toxoide tetanico pasadena",
      "vacuna del tetano pasadena",
    ],
    keywordsEn: [
      "flu shot pasadena",
      "flu vaccine pasadena",
      "tetanus shot pasadena",
      "tdap vaccine pasadena",
    ],
    features: [
      "Vacuna contra la influenza (flu)",
      "Toxoide tetánico",
      "Aplicación por personal médico",
      "Atención en español",
    ],
    featuresEn: [
      "Influenza (flu) vaccine",
      "Tetanus toxoid",
      "Administered by medical staff",
      "Care in Spanish",
    ],
    longDescription: `Aplicamos la vacuna contra la influenza y el toxoide tetánico sin cita, en minutos y con registro por escrito para que lo lleves a la escuela, al trabajo o a tu trámite.

## ¿Cuándo toca la vacuna de la influenza?

Cada año, y conviene ponerla al inicio de la temporada, entre septiembre y octubre, porque la protección tarda unas dos semanas en instalarse. Ponerla tarde sigue sirviendo: la temporada en Texas se extiende hasta bien entrado el invierno.

## ¿Cada cuánto se pone el tétanos?

El refuerzo se pone cada diez años. También se adelanta cuando hay una herida sucia, profunda o con metal oxidado y han pasado más de cinco años desde la última dosis. Si no recuerdas cuándo fue la tuya, dilo: se decide con base en eso.

## ¿Qué reacciones son normales?

Dolor o enrojecimiento en el brazo uno o dos días, y a veces cansancio o febrícula. No significa que la vacuna te haya enfermado. Lo que sí hay que atender de inmediato: ronchas por todo el cuerpo, hinchazón de labios o lengua, o dificultad para respirar.

## ¿Sirven para trámites?

Sí. Te entregamos el comprobante con fecha. Si estás haciendo un trámite migratorio, el [examen I-693](/services/examenes-inmigracion) incluye la revisión completa del esquema y la aplicación de las vacunas que exige USCIS.

## ¿Pueden vacunarse los niños aquí?

Aplicamos influenza y toxoide tetánico a partir de la edad indicada para cada vacuna. El esquema completo de la infancia lo lleva el pediatra o la clínica de vacunación del condado; si te falta una dosis puntual para la escuela, dinos cuál y te decimos si la tenemos.

${WHY_ES}

${PAYMENT_ES}

${AREAS_ES}`,
    longDescriptionEn: `We give the influenza vaccine and tetanus toxoid walk-in, in minutes, with written documentation you can take to school, work or your paperwork.

## When is the flu shot due?

Every year, ideally at the start of the season, September to October, because protection takes about two weeks to build. Getting it late still helps: the Texas season runs well into winter.

## How often is the tetanus booster?

Every ten years. It is also moved up when there is a dirty or deep wound, or one involving rusty metal, and more than five years have passed since your last dose. If you cannot recall when yours was, say so: that is how the decision is made.

## Which reactions are normal?

Soreness or redness in the arm for a day or two, sometimes fatigue or a slight fever. It does not mean the vaccine made you sick. What needs immediate attention: a body-wide rash, swelling of lips or tongue, or trouble breathing.

## Do they count for paperwork?

Yes. We give you dated documentation. If you are going through an immigration process, the [I-693 exam](/en/services/examenes-inmigracion) includes a full review of your schedule and the vaccines USCIS requires.

## Can children be vaccinated here?

We give influenza and tetanus toxoid from the age indicated for each vaccine. The full childhood schedule is handled by a pediatrician or the county immunization clinic; if you need one specific dose for school, tell us which and we will say whether we have it.

${WHY_EN}

${PAYMENT_EN}

${AREAS_EN}`,
  },
  {
    slug: "sueros-vitaminados",
    order: 23,
    category: "tratamientos",
    icon: "Droplets",
    title: "Suero de Vitamina B12 (Terapia IV)",
    titleEn: "Vitamin B12 IV Therapy",
    shortDescription:
      "Suero de vitamina B12 (terapia IV) en Spencer Hwy, Pasadena. Trato cercano en español y precios cómodos.",
    shortDescriptionEn:
      "Vitamin B12 IV therapy on Spencer Hwy, Pasadena. Friendly care in Spanish and comfortable prices.",
    description:
      "Suero de vitamina B12 (terapia IV) en Spencer Hwy, Pasadena. Trato cercano en español y precios cómodos.",
    descriptionEn:
      "Vitamin B12 IV therapy on Spencer Hwy, Pasadena. Friendly care in Spanish and comfortable prices.",
    keywords: [
      "sueros vitaminados pasadena",
      "terapia iv pasadena",
      "suero de vitaminas pasadena",
      "suero de vitamina b12 pasadena",
    ],
    keywordsEn: [
      "vitamin iv therapy pasadena",
      "iv drip pasadena",
      "vitamin b12 iv pasadena",
      "vitamin drip pasadena",
    ],
    features: [
      "Suero de vitamina B12",
      "Evaluación antes de aplicarlo",
      "Aplicación por personal médico",
      "Atención en español",
    ],
    featuresEn: [
      "Vitamin B12 IV drip",
      "Evaluation before starting",
      "Administered by medical staff",
      "Care in Spanish",
    ],
    longDescription: `El suero que aplicamos es de vitamina B12: entra por vía intravenosa y lo aplica y vigila personal médico. En la Michoacana lo hacemos en un área tranquila, con una evaluación breve antes para confirmar que es apropiado para ti.

## ¿Cuánto tarda la aplicación?

Entre 30 y 45 minutos, sentado y con el brazo libre. Antes se revisan tu presión y tus antecedentes, y durante la aplicación el personal está pendiente de cómo te sientes. Puedes venir sin cita, aunque conviene llamar antes para confirmar disponibilidad del día.

## ¿Qué lleva el suero?

Vitamina B12. Pregunta en la clínica cuánto cuesta antes de empezar. Si tomas medicamentos o tienes problemas de riñón o del corazón, dilo en la evaluación.

## ¿Suero o inyección de B12?

Los dos llevan vitamina B12. La **inyección intramuscular** es más rápida y barata: menos de cinco minutos, sin vía intravenosa y todos los días sin cita. Lo sensato es medir primero: mira la [promoción de examen general de sangre más B12](/promociones) y la [guía de la vitamina B12](/blog/vitamina-b12-pasadena-beneficios-inyecciones).

## ¿Quién no debería ponerse uno?

Un suero no sustituye un diagnóstico. Si llevas días con vómito, diarrea, fiebre o te sientes muy débil, lo primero es una consulta: esos síntomas pueden tener una causa que se trata de otra manera. Aquí te atendemos el mismo día y, si hace falta, pasamos a [laboratorio](/services/examenes-sangre).

${WHY_ES}

${PAYMENT_ES}

${AREAS_ES}`,
    longDescriptionEn: `The IV we give is a vitamin B12 drip: it is delivered intravenously, given and monitored by medical staff. At La Michoacana we do it in a quiet area, with a short evaluation first to confirm it is appropriate for you.

## How long does it take?

Between 30 and 45 minutes, seated, with one arm free. Your blood pressure and history are checked first, and staff keep an eye on how you feel throughout. You can walk in, though it helps to call ahead to confirm availability that day.

## What is in the drip?

Vitamin B12. Ask at the clinic what it costs before starting. If you take medication or have kidney or heart problems, say so during the evaluation.

## IV drip or B12 injection?

Both carry vitamin B12. The **intramuscular injection** is faster and cheaper: under five minutes, no IV line, available every day without an appointment. The sensible move is to measure first: see the [blood panel plus B12 promotion](/en/promociones) and the [vitamin B12 guide](/en/blog/vitamina-b12-pasadena-beneficios-inyecciones).

## Who should not get one?

A drip is not a diagnosis. If you have had days of vomiting, diarrhea, fever or feel very weak, start with a visit: those symptoms can have a cause that is treated differently. We see you the same day and move to [lab work](/en/services/examenes-sangre) if needed.

${WHY_EN}

${PAYMENT_EN}

${AREAS_EN}`,
  },
  {
    slug: "suturas-heridas",
    order: 24,
    category: "tratamientos",
    icon: "Scissors",
    title: "Suturas de Heridas",
    titleEn: "Wound Suturing",
    shortDescription:
      "Suturas de heridas en Spencer Hwy, Pasadena. Cierre de cortes y heridas. Solo llega; no ocupas cita.",
    shortDescriptionEn:
      "Wound suturing on Spencer Hwy, Pasadena. Closing cuts and wounds. Just show up; no appointment necessary.",
    description:
      "Suturas de heridas en Spencer Hwy, Pasadena. Cierre de cortes y heridas. Solo llega; no ocupas cita.",
    descriptionEn:
      "Wound suturing on Spencer Hwy, Pasadena. Closing cuts and wounds. Just show up; no appointment necessary.",
    keywords: [
      "suturas pasadena",
      "puntos para herida pasadena",
      "cerrar herida pasadena",
      "doctor para cortadas pasadena",
    ],
    keywordsEn: [
      "wound suturing pasadena",
      "stitches pasadena",
      "laceration repair pasadena",
      "cut treatment pasadena",
    ],
    features: [
      "Cierre de heridas con suturas",
      "Limpieza y desinfección",
      "Atención sin cita previa",
      "Indicaciones de cuidado posterior",
    ],
    featuresEn: [
      "Wound closure with sutures",
      "Cleaning and disinfection",
      "Walk-ins welcome",
      "After-care instructions",
    ],
    longDescription: `Un corte que necesita puntos cierra mejor cuando se sutura pronto. Aquí se limpia, se cierra con anestesia local y se te explica cómo cuidarlo y cuándo volver a retirar los puntos.

## ¿Cuántas horas tengo para suturar?

Cuanto antes, mejor: la mayoría de los cortes limpios se suturan dentro de las primeras horas. Pasado ese tiempo el riesgo de infección sube y a veces conviene cerrar de otra forma o dejar que cicatrice solo. Si el corte es en la cara, ve pronto por el resultado estético.

## ¿Qué heridas sí y cuáles no?

Se suturan cortes limpios y rectos que no cierran solos. Requieren otra vía las heridas con mucha suciedad o material dentro, las mordeduras (que suelen no suturarse), las que llegan a hueso o tendón y las que sangran a chorro: eso último es sala de emergencias, no clínica.

## ¿Cuándo se quitan los puntos?

Depende del sitio: en la cara, entre cinco y siete días; en brazos y manos, unos diez; en piernas y espalda, de diez a catorce. Ese retiro también se hace aquí, aunque te hayan suturado en otro lugar.

## ¿Qué debo vigilar en casa?

Mantén la herida limpia y seca las primeras 24 horas, cámbiale el vendaje según se indique y vuelve si aparece enrojecimiento que crece, pus, mal olor o fiebre. Se revisa además si te toca el [refuerzo del tétanos](/services/vacunas), sobre todo en heridas sucias.

## ¿Duele que te pongan puntos?

Se aplica anestesia local antes: sientes el piquete inicial y después presión. Lo que más molesta suele ser la limpieza de la herida, no la sutura, y dura poco.

${WHY_ES}

${PAYMENT_ES}

${AREAS_ES}`,
    longDescriptionEn: `A cut that needs stitches closes better when it is sutured early. Here it is cleaned, closed with local anesthesia, and we explain how to care for it and when to come back for removal.

## How many hours do I have?

The sooner the better: most clean cuts are sutured within the first few hours. After that, infection risk rises and sometimes it is better to close it another way or let it heal on its own. If the cut is on the face, go early for the cosmetic result.

## Which wounds can be sutured?

Clean, straight cuts that will not close on their own. Other routes are needed for wounds with heavy dirt or material inside, bites (usually not sutured), wounds reaching bone or tendon, and spurting bleeding: that last one is an emergency room, not a clinic.

## When do stitches come out?

It depends on the site: face, five to seven days; arms and hands, about ten; legs and back, ten to fourteen. We remove them here too, even if you were sutured somewhere else.

## What should I watch at home?

Keep the wound clean and dry for the first 24 hours, change the dressing as instructed, and come back if you get spreading redness, pus, a bad smell or fever. We also check whether you are due for a [tetanus booster](/en/services/vacunas), especially with dirty wounds.

## Does getting stitches hurt?

Local anesthesia is given first: you feel the initial pinch, then pressure. What usually bothers people most is cleaning the wound, not the suturing, and it does not last long.

${WHY_EN}

${PAYMENT_EN}

${AREAS_EN}`,
  },
  {
    slug: "curacion-heridas",
    order: 25,
    category: "tratamientos",
    icon: "Bandage",
    title: "Cura y Curación de Heridas",
    titleEn: "Wound Care",
    shortDescription:
      "Cura y curación de heridas en Spencer Hwy, Pasadena. Limpieza y vendajes. Solo llega; no ocupas cita.",
    shortDescriptionEn:
      "Wound care on Spencer Hwy, Pasadena. Cleaning and dressings. Just show up; no appointment necessary.",
    description:
      "Cura y curación de heridas en Spencer Hwy, Pasadena. Limpieza y vendajes. Solo llega; no ocupas cita.",
    descriptionEn:
      "Wound care on Spencer Hwy, Pasadena. Cleaning and dressings. Just show up; no appointment necessary.",
    keywords: [
      "curacion de heridas pasadena",
      "cura de heridas pasadena",
      "cambio de vendaje pasadena",
      "limpieza de herida pasadena",
    ],
    keywordsEn: [
      "wound care pasadena",
      "wound dressing pasadena",
      "dressing change pasadena",
      "wound cleaning pasadena",
    ],
    features: [
      "Limpieza y desinfección",
      "Cambio de vendajes",
      "Seguimiento de la cicatrización",
      "Atención en español",
    ],
    featuresEn: [
      "Cleaning and disinfection",
      "Dressing changes",
      "Healing follow-up",
      "Care in Spanish",
    ],
    longDescription: `Una herida que se limpia bien y se cubre como toca cierra antes y se infecta menos. En la Michoacana hacemos curaciones sin cita, con el material adecuado y seguimiento hasta que cierra.

## ¿Qué heridas atendemos?

Heridas de trabajo y de casa, cortes ya suturados que necesitan cambio de vendaje, heridas después de una cirugía, quemaduras pequeñas, raspones profundos y llagas que llevan semanas sin cerrar, incluidas las del pie de quien vive con diabetes.

## ¿Cómo es una curación?

Se retira el vendaje anterior, se limpia la herida, se revisa si hay tejido muerto o señales de infección, se aplica el apósito que le corresponde a esa herida y se cubre. Toma pocos minutos y, según el caso, se repite cada dos o tres días.

## ¿Cuándo hay que venir de inmediato?

Cuando el enrojecimiento crece alrededor, sale pus o mal olor, aparece fiebre, la zona se hincha o el dolor aumenta en vez de bajar. También si la herida fue con metal oxidado o mordida: ahí se revisa además si te toca refuerzo de la vacuna del tétanos.

## ¿Y si soy diabético?

Las heridas en el pie merecen una revisión pronta, aunque se vean pequeñas y no duelan. La falta de sensibilidad hace que se descubran tarde. Aquí puedes combinar la curación con el [control de diabetes](/services/condiciones-cronicas) y revisar de paso tu azúcar.

## ¿Retiran puntos puestos en otro lugar?

Sí, aunque te hayan atendido en urgencias o en otra clínica. Trae la indicación si la tienes, y si no, se revisa la herida y se decide si ya toca retirarlos o conviene esperar unos días más.

${WHY_ES}

${PAYMENT_ES}

${AREAS_ES}`,
    longDescriptionEn: `A wound that is cleaned properly and dressed the right way closes sooner and gets infected less often. At La Michoacana we do wound care walk-in, with the right supplies and follow-up until it closes.

## Which wounds do you treat?

Work and household wounds, sutured cuts that need dressing changes, wounds after surgery, small burns, deep scrapes and sores that have gone weeks without closing, including foot wounds in people living with diabetes.

## What does a wound care visit involve?

The old dressing comes off, the wound is cleaned, we check for dead tissue or signs of infection, apply the dressing that suits that wound and cover it. It takes a few minutes and, depending on the case, repeats every two or three days.

## When should I come in right away?

When redness spreads around it, there is pus or a bad smell, fever appears, the area swells or pain increases instead of easing. Also if the wound came from rusty metal or a bite: we then check whether you are due for a tetanus booster.

## What if I have diabetes?

Foot wounds deserve a prompt look, even when they seem small and do not hurt. Reduced sensation means they get noticed late. Here you can combine wound care with [diabetes care](/en/services/condiciones-cronicas) and have your blood sugar checked at the same time.

## Do you remove stitches placed elsewhere?

Yes, even if you were treated at an emergency room or another clinic. Bring the instructions if you have them; if not, we examine the wound and decide whether it is time to remove them or better to wait a few more days.

${WHY_EN}

${PAYMENT_EN}

${AREAS_EN}`,
  },
  {
    slug: "cirugias-menores",
    order: 26,
    category: "tratamientos",
    icon: "Stethoscope",
    title: "Cirugías Menores",
    titleEn: "Minor Surgery",
    shortDescription:
      "Cirugías menores en Spencer Hwy, Pasadena: lunares, quistes y lipomas. Procedimiento ambulatorio.",
    shortDescriptionEn:
      "Minor surgery on Spencer Hwy, Pasadena: moles, cysts and lipomas. Outpatient procedure.",
    description:
      "Cirugías menores en Spencer Hwy, Pasadena: lunares, quistes y lipomas. Procedimiento ambulatorio.",
    descriptionEn:
      "Minor surgery on Spencer Hwy, Pasadena: moles, cysts and lipomas. Outpatient procedure.",
    keywords: [
      "cirugia menor pasadena",
      "quitar lunar pasadena",
      "extraccion de quiste pasadena",
      "cirugia ambulatoria pasadena",
    ],
    keywordsEn: [
      "minor surgery pasadena",
      "mole removal pasadena",
      "cyst removal pasadena",
      "lipoma removal pasadena",
    ],
    features: [
      "Procedimientos ambulatorios",
      "Anestesia local",
      "Extracción de lunares, quistes y lipomas",
      "Cuidado posterior explicado",
    ],
    featuresEn: [
      "Outpatient procedures",
      "Local anesthesia",
      "Removal of moles, cysts and lipomas",
      "After-care explained",
    ],
    longDescription: `Los procedimientos menores de piel y tejidos blandos se hacen aquí mismo, con anestesia local y en una sola visita. Sales caminando y con indicaciones claras de cuidado.

## ¿Qué se puede quitar?

Lunares, quistes sebáceos, lipomas, verrugas y pequeñas lesiones de piel que molestan, se irritan con la ropa o han cambiado de aspecto. Primero se revisa la lesión; si por su aspecto conviene estudiarla o requiere cirugía mayor, se orienta la referencia.

## ¿Cómo es el procedimiento?

Se limpia la zona y se aplica anestesia local: sientes el piquete inicial y después presión. Se retira la lesión, se cierra con puntos si hace falta y se cubre. Entre preparación y cierre suelen ser de 20 a 40 minutos, según el tamaño y el sitio.

## ¿Queda cicatriz?

Cualquier corte deja marca; lo que cambia es cuánto se nota. Influyen el tamaño, la zona y cómo cuides la herida después: mantenerla limpia, no exponerla al sol los primeros meses y no arrancar la costra. Te damos las indicaciones por escrito.

## ¿Qué debo vigilar después?

Enrojecimiento que crece, pus, mal olor, fiebre o dolor que aumenta a partir del tercer día. El [retiro de puntos](/services/suturas-heridas) y las curaciones de seguimiento también se hacen aquí, sin cita.

## ¿Se manda a analizar lo que se retira?

Cuando el aspecto de la lesión lo amerita, la muestra se envía a estudio y te explicamos el resultado cuando llega. Si desde la evaluación se ve que el caso necesita a un especialista, se orienta la referencia antes de hacer nada.

## ¿Cuándo puedo volver a mi rutina?

El mismo día para trabajo de oficina. Si tu trabajo es físico o la zona queda en una articulación, conviene evitar esfuerzo unos días para que la herida no se abra. Te lo decimos según dónde esté y cómo cerró.

${WHY_ES}

${PAYMENT_ES}

${AREAS_ES}`,
    longDescriptionEn: `Minor skin and soft-tissue procedures are done right here, with local anesthesia and in a single visit. You walk out with clear aftercare instructions.

## What can be removed?

Moles, sebaceous cysts, lipomas, warts and small skin lesions that bother you, rub against clothing or have changed in appearance. The lesion is examined first; if its appearance calls for study or it needs major surgery, we guide the referral.

## What does the procedure involve?

The area is cleaned and local anesthesia is given: you feel the initial pinch, then pressure. The lesion is removed, closed with stitches if needed and covered. From prep to closure it usually takes 20 to 40 minutes, depending on size and location.

## Will it leave a scar?

Any cut leaves a mark; what changes is how noticeable it is. Size, location and aftercare all matter: keeping it clean, avoiding sun exposure for the first months and not picking the scab. We give you written instructions.

## What should I watch for afterward?

Spreading redness, pus, bad smell, fever or pain that increases from the third day on. [Stitch removal](/en/services/suturas-heridas) and follow-up wound care are also done here, walk-in.

## Is what you remove sent for analysis?

When the appearance of the lesion warrants it, the sample is sent for study and we explain the result when it arrives. If the evaluation shows the case needs a specialist, we guide the referral before doing anything.

## When can I go back to my routine?

The same day for desk work. If your job is physical or the area is over a joint, it is best to avoid strain for a few days so the wound does not open. We tell you based on where it is and how it closed.

${WHY_EN}

${PAYMENT_EN}

${AREAS_EN}`,
  },
  {
    slug: "drenaje-abscesos",
    order: 27,
    category: "tratamientos",
    icon: "Droplet",
    title: "Drenaje de Abscesos",
    titleEn: "Abscess Drainage",
    shortDescription:
      "Drenaje de abscesos en Spencer Hwy, Pasadena. Tratamiento de infecciones de piel. Solo llega; no ocupas cita.",
    shortDescriptionEn:
      "Abscess drainage on Spencer Hwy, Pasadena. Treatment of skin infections. Just show up; no appointment necessary.",
    description:
      "Drenaje de abscesos en Spencer Hwy, Pasadena. Tratamiento de infecciones de piel. Solo llega; no ocupas cita.",
    descriptionEn:
      "Abscess drainage on Spencer Hwy, Pasadena. Treatment of skin infections. Just show up; no appointment necessary.",
    keywords: [
      "drenaje de absceso pasadena",
      "drenar absceso pasadena",
      "infeccion de piel pasadena",
      "tratamiento de absceso pasadena",
    ],
    keywordsEn: [
      "abscess drainage pasadena",
      "drain abscess pasadena",
      "skin infection pasadena",
      "boil treatment pasadena",
    ],
    features: [
      "Drenaje del absceso",
      "Limpieza y desinfección",
      "Anestesia local",
      "Indicaciones de cuidado posterior",
    ],
    featuresEn: [
      "Abscess drainage",
      "Cleaning and disinfection",
      "Local anesthesia",
      "After-care instructions",
    ],
    longDescription: `Un absceso es una bolsa de pus bajo la piel que no se quita con antibiótico solo: hay que drenarla. En la Michoacana lo hacemos con anestesia local, sin cita, y el alivio se siente casi de inmediato.

## ¿Cómo sé que es un absceso?

Un bulto rojo, caliente y doloroso que crece en días, a veces con una punta blanca o amarilla y con la piel tensa. Puede venir con fiebre o con la zona endurecida alrededor. Si está en la ingle, la axila o la cara, conviene revisarlo pronto.

## ¿Qué se hace en la visita?

Se evalúa la zona, se aplica anestesia local y se hace una incisión pequeña para sacar el pus. Se limpia por dentro, a veces se deja una gasa para que siga drenando y se cubre. El procedimiento dura pocos minutos y muchas personas notan alivio al salir.

## ¿Necesito antibiótico?

No siempre. En muchos casos el drenaje resuelve el problema, y el antibiótico se reserva para cuando hay fiebre, la infección se está extendiendo o hay condiciones como diabetes. Eso se decide al revisarte, no por teléfono.

## ¿Y después?

Te damos indicaciones de limpieza y una cita de seguimiento para revisar la herida. Si la zona vuelve a llenarse, aumenta el dolor o aparece fiebre, regresa. Los abscesos que se repiten en el mismo lugar merecen estudiarse: a veces hay una causa de fondo, como azúcar alta sin diagnosticar.

## ¿Qué pasa si el absceso todavía está duro?

Cuando la infección aún no forma pus, drenar no sirve. En ese caso se trata con antibiótico y calor local y se revisa en dos o tres días: si se forma la bolsa, se drena entonces.

${WHY_ES}

${PAYMENT_ES}

${AREAS_ES}`,
    longDescriptionEn: `An abscess is a pocket of pus under the skin that antibiotics alone will not clear: it has to be drained. At La Michoacana we do it with local anesthesia, walk-in, and the relief is almost immediate.

## How do I know it is an abscess?

A red, warm, painful lump that grows over days, sometimes with a white or yellow point and tight skin. It can come with fever or with hardened tissue around it. If it is in the groin, armpit or face, get it looked at sooner.

## What happens during the visit?

The area is evaluated, local anesthesia is given and a small incision releases the pus. The cavity is cleaned, sometimes packed with gauze so it keeps draining, and covered. The procedure takes a few minutes and most people feel better on the way out.

## Do I need antibiotics?

Not always. Drainage alone resolves many cases, and antibiotics are kept for fever, spreading infection or conditions such as diabetes. That is decided when we examine you, not over the phone.

## What comes next?

You get cleaning instructions and a follow-up visit to check the wound. If it fills up again, the pain increases or fever appears, come back. Abscesses that keep returning in the same spot deserve a workup: sometimes there is an underlying cause, such as undiagnosed high blood sugar.

## What if the abscess is still hard?

When the infection has not formed pus yet, draining does not help. In that case it is treated with antibiotics and local heat and rechecked in two or three days: if a pocket forms, it is drained then.

${WHY_EN}

${PAYMENT_EN}

${AREAS_EN}`,
  },
  {
    slug: "unas-encarnadas",
    order: 28,
    category: "tratamientos",
    icon: "Footprints",
    title: "Extracción de Uñas Encarnadas",
    titleEn: "Ingrown Toenail Removal",
    shortDescription:
      "Extracción de uñas encarnadas en Spencer Hwy, Pasadena. Procedimiento con anestesia local. Trato cercano en español y precios cómodos.",
    shortDescriptionEn:
      "Ingrown toenail removal on Spencer Hwy, Pasadena. Procedure with local anesthesia. Friendly care in Spanish and comfortable prices.",
    description:
      "Extracción de uñas encarnadas en Spencer Hwy, Pasadena. Procedimiento con anestesia local. Trato cercano en español y precios cómodos.",
    descriptionEn:
      "Ingrown toenail removal on Spencer Hwy, Pasadena. Procedure with local anesthesia. Friendly care in Spanish and comfortable prices.",
    keywords: [
      "uña encarnada pasadena",
      "extraccion de uña encarnada pasadena",
      "tratamiento uña encarnada pasadena",
      "doctor para uña encarnada pasadena",
    ],
    keywordsEn: [
      "ingrown toenail pasadena",
      "ingrown toenail removal pasadena",
      "ingrown nail treatment pasadena",
      "toenail doctor pasadena",
    ],
    features: [
      "Tratamiento de la uña encarnada",
      "Anestesia local",
      "Alivio del dolor",
      "Indicaciones de cuidado posterior",
    ],
    featuresEn: [
      "Ingrown toenail treatment",
      "Local anesthesia",
      "Pain relief",
      "After-care instructions",
    ],
    longDescription: `La uña encarnada se resuelve en una visita: anestesia local, retiro de la porción que se está clavando y alivio inmediato. Se hace sin cita y en español.

## ¿Cómo empieza?

Casi siempre por cortar la uña en curva o demasiado corta, por zapatos apretados o por un golpe. El borde se entierra en la piel, la zona se inflama y el roce con el zapato la empeora cada día. El dedo gordo del pie es el que se lleva la mayoría de los casos.

## ¿Cómo es el procedimiento?

Se limpia el dedo y se aplica anestesia local; después se retira solo la porción encarnada, no toda la uña. Si hay infección, se drena y se indica tratamiento. Son pocos minutos y sales caminando, con el dedo vendado.

## ¿Qué cuidados siguen?

Mantén el dedo limpio y seco, usa zapato holgado unos días y evita correr o cargar peso al principio. Los remedios de internet, como cortar una "V" en la uña o meter algodón sin limpieza, suelen terminar en infección.

## ¿Y si tengo diabetes?

No la trates en casa. Cualquier procedimiento en el pie de una persona con diabetes merece revisión médica, porque la circulación y la sensibilidad cambian el riesgo. Aquí puedes combinarlo con [curación de heridas](/services/curacion-heridas) y revisión de tu azúcar.

## ¿Vuelve a salir?

Puede volver si la causa sigue ahí: cortar la uña en curva, zapatos apretados o una forma de uña que se encarna sola. Te enseñamos cómo cortarla recta y, si se repite varias veces en el mismo dedo, se valora un procedimiento que trata la raíz del problema.

${WHY_ES}

${PAYMENT_ES}

${AREAS_ES}`,
    longDescriptionEn: `An ingrown toenail is fixed in one visit: local anesthesia, removal of the portion digging into the skin and immediate relief. Walk-in, in Spanish.

## How does it start?

Almost always from cutting the nail curved or too short, tight shoes or an impact. The edge buries itself in the skin, the area swells and shoe friction makes it worse every day. The big toe takes most of the cases.

## What does the procedure involve?

The toe is cleaned and local anesthesia is given; then only the ingrown portion is removed, not the whole nail. If there is infection, it is drained and treatment is prescribed. It takes a few minutes and you walk out with the toe bandaged.

## What aftercare is needed?

Keep the toe clean and dry, wear loose shoes for a few days and avoid running or carrying weight at first. Internet remedies, such as cutting a "V" in the nail or packing cotton without cleaning, usually end in infection.

## What if I have diabetes?

Do not treat it at home. Any foot procedure in a person with diabetes deserves medical review, because circulation and sensation change the risk. Here you can combine it with [wound care](/en/services/curacion-heridas) and a blood sugar check.

## Will it come back?

It can, if the cause is still there: cutting the nail curved, tight shoes, or a nail shape that tends to dig in. We show you how to cut it straight and, if it keeps returning on the same toe, we assess a procedure that treats the root of the problem.

${WHY_EN}

${PAYMENT_EN}

${AREAS_EN}`,
  },
  {
    slug: "farmacia",
    order: 29,
    category: "tratamientos",
    icon: "Pill",
    title: "Farmacia",
    titleEn: "Pharmacy",
    shortDescription:
      "Al terminar tu consulta, compras aquí mismo lo que te recetó el equipo médico.",
    shortDescriptionEn:
      "After your visit, buy what the medical team prescribed right here, no extra stop.",
    description:
      "Farmacia en la clínica en Pasadena, TX: al terminar tu consulta compras aquí mismo los medicamentos que te recetó el equipo médico, sin otra parada.",
    descriptionEn:
      "On-site pharmacy in Pasadena, TX: after your visit, buy the medicines the medical team prescribed right here at the clinic, with no extra stop.",
    keywords: [
      "farmacia en pasadena",
      "farmacia hispana pasadena",
      "farmacia cerca de mí pasadena",
      "medicamentos en la clinica pasadena",
    ],
    keywordsEn: [
      "pharmacy pasadena",
      "hispanic pharmacy pasadena",
      "pharmacy near me pasadena",
      "clinic medications pasadena",
    ],
    features: [
      "Farmacia en la misma clínica",
      "Medicamentos que te recetó el equipo médico",
      "Opciones de marca y genéricas",
      "Explicación de cada medicamento en español",
    ],
    featuresEn: [
      "Pharmacy inside the same clinic",
      "The medicines the medical team prescribed for you",
      "Brand-name and generic options",
      "Each medicine explained in Spanish",
    ],
    longDescription: `Farmacia en la clínica: cuando termina tu consulta en Spencer Highway, compras aquí mismo los medicamentos que te recetó el equipo médico y te vas a casa con el tratamiento en la mano, sin hacer otra parada en Pasadena.

## ¿Cómo funciona?

El equipo médico de la clínica te revisa y te receta lo que necesitas. Al salir del consultorio pasas a la farmacia del mismo local, pagas tus medicamentos y te explicamos en español cómo tomarlos.

## ¿Qué medicamentos venden?

Los que te recetó el equipo médico en tu consulta, en opción de marca o genérica cuando existe. La farmacia trabaja solo con las recetas de la propia clínica: no vende medicamentos con recetas de otros médicos.

## ¿Me explican cómo tomarlos?

Sí, y conviene preguntar: a qué hora, con o sin comida, cuántos días, qué hacer si se te olvida una dosis y con qué no mezclarlo. Esa conversación evita la mitad de los problemas con los medicamentos.

## ¿Cuánto cuestan?

Pregunta el precio antes de salir de la consulta, como con cualquier otro servicio. Se paga en el momento, con efectivo o tarjeta, sin seguro de por medio; si es tu primera vez sin seguro, mira las [opciones que hay en Pasadena](/blog/atencion-medica-sin-seguro-pasadena).

## ¿Puedo preguntar por interacciones?

Sí. Dinos qué otros medicamentos tomas, incluidos los de venta libre, las vitaminas y los remedios de herbolaria, que también interactúan. Es la conversación que evita la mayoría de los problemas y no cuesta nada tenerla.

${WHY_ES}

${PAYMENT_ES}

${AREAS_ES}`,
    longDescriptionEn: `On-site pharmacy: when your visit on Spencer Highway is over, you buy the medicines the medical team prescribed right here and head home with your treatment in hand, with no extra stop in Pasadena.

## How does it work?

The clinic's doctor examines you and prescribes what you need. When you leave the exam room you go to the pharmacy in the same building, pay for your medicines and we explain in Spanish how to take them.

## Which medicines do you sell?

The ones the medical team prescribed during your visit, as a brand-name or generic option where one exists. The pharmacy works only with the clinic's own prescriptions: it does not sell medicines on prescriptions from other doctors.

## Will you explain how to take them?

Yes, and it is worth asking: what time, with or without food, for how many days, what to do if you miss a dose and what not to mix it with. That conversation prevents half of medication problems.

## What do they cost?

Ask the price before leaving the visit, as with any other service. You pay on the spot, cash or card, with no insurance involved; if this is your first time without insurance, see [the options in Pasadena](/en/blog/atencion-medica-sin-seguro-pasadena).

## Can I ask about interactions?

Yes. Tell us what else you take, including over-the-counter products, vitamins and herbal remedies, which also interact. It is the conversation that prevents most problems, and it costs nothing to have it.

${WHY_EN}

${PAYMENT_EN}

${AREAS_EN}`,
  },
];
