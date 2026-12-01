import type { ServiceFaq } from "@/types";

// FAQs generales del home (bilingüe). También alimentan el FAQPage JSON-LD.
export const HOME_FAQS: ServiceFaq[] = [
  {
    question: "¿Necesito cita para que me atiendan?",
    answer:
      "No. Atendemos sin cita previa de lunes a sábado de 9:00 AM a 9:00 PM y domingo de 9:00 AM a 7:00 PM. También puedes llamarnos para reservar un horario.",
    questionEn: "Do I need an appointment to be seen?",
    answerEn:
      "No. We welcome walk-ins Monday to Saturday from 9:00 AM to 9:00 PM and Sunday from 9:00 AM to 7:00 PM. You can also call us to reserve a time.",
  },
  {
    question: "¿Atienden a pacientes sin seguro médico?",
    answer:
      "Sí. No necesitas seguro médico; manejamos precios accesibles y transparentes. Pregúntanos por el costo antes de tu visita.",
    questionEn: "Do you see patients without health insurance?",
    answerEn:
      "Yes. You don't need insurance; we offer affordable, transparent pricing. Ask us about the cost before your visit.",
  },
  {
    question: "¿El personal habla español?",
    answer:
      "Sí, todo nuestro equipo te atiende 100% en español. También ofrecemos atención en inglés.",
    questionEn: "Does the staff speak Spanish?",
    answerEn:
      "Yes, our entire team cares for you 100% in Spanish. We also offer care in English.",
  },
  {
    question: "¿Aplican inyecciones de vitamina B12?",
    answer:
      "Sí. Aplicamos inyecciones de vitamina B12 sin cita, todos los días. Si tienes cansancio, hormigueo o poca energía, medimos tu nivel con un análisis de sangre y aplicamos la inyección el mismo día. Pregunta por la promoción de examen general de sangre + inyección de B12 por $99.",
    questionEn: "Do you give vitamin B12 injections?",
    answerEn:
      "Yes. We give vitamin B12 injections every day, no appointment needed. If you feel tired, have tingling or low energy, we check your level with a blood test and give the shot the same day. Ask about our blood panel + B12 injection promotion for $99.",
  },
  {
    question: "¿Qué servicios ofrecen?",
    answer:
      "Medicina familiar, exámenes de inmigración I-693 (temporalmente pausado hasta nuevo aviso), laboratorio y análisis de sangre, ultrasonido, ginecología, examen DOT, control de diabetes e hipertensión y mucho más.",
    questionEn: "What services do you offer?",
    answerEn:
      "Family medicine, I-693 immigration exams (temporarily paused until further notice), lab work and blood tests, ultrasound, gynecology, DOT exams, diabetes and hypertension management and much more.",
  },
  {
    question: "¿Puedo tener a mi médico primario en esta clínica?",
    answer:
      "Sí. Ofrecemos atención de médico primario y medicina familiar: chequeos generales, control de diabetes e hipertensión, análisis de sangre y seguimiento continuo para toda la familia.",
    questionEn: "Can I have my primary care doctor at this clinic?",
    answerEn:
      "Yes. We offer primary care and family medicine: general checkups, diabetes and hypertension management, blood tests and ongoing follow-up for the whole family.",
  },
  {
    question: "¿Atienden a niños y adolescentes?",
    answer:
      "Sí. Como clínica familiar en Spencer Hwy atendemos a niños y adolescentes sin cita y sin seguro: consulta por fiebre, tos, alergias o dolor de garganta (con prueba rápida de estreptococo), el examen físico escolar y deportivo, y las vacunas de influenza y toxoide tetánico desde la edad indicada para cada una. Trae el formulario de la escuela o de la liga y la cartilla de vacunas.",
    questionEn: "Do you see children and teens?",
    answerEn:
      "Yes. As a family clinic on Spencer Hwy, we see children and teens with no appointment and no insurance needed: visits for fever, cough, allergies or a sore throat (with a rapid strep test), school and sports physicals, and flu and tetanus toxoid vaccines from the age indicated for each one. Bring the school or league form and the vaccination record.",
  },
  {
    question: "¿Hay una clínica hispana cerca de mí en Pasadena o Houston?",
    answer:
      "Sí. Clínica Hispana Nueva Salud Michoacana es una clínica hispana y latina en 6500 Spencer Hwy Ste 180, Pasadena, TX 77505, a minutos del área de Houston. Somos un centro médico cerca de ti, con atención 100% en español.",
    questionEn: "Is there a Hispanic clinic near me in Pasadena or Houston?",
    answerEn:
      "Yes. Clínica Hispana Nueva Salud Michoacana is a Hispanic and Latino clinic at 6500 Spencer Hwy Ste 180, Pasadena, TX 77505, minutes from the Houston area. We are a medical center near you, with care 100% in Spanish.",
  },
  {
    question: "¿Dónde están ubicados?",
    answer:
      "Estamos en 6500 Spencer Hwy Ste 180, Pasadena, TX 77505, sirviendo a Pasadena, Deer Park, La Porte, South Houston, Pearland, Friendswood y el área de Houston.",
    questionEn: "Where are you located?",
    answerEn:
      "We are at 6500 Spencer Hwy Ste 180, Pasadena, TX 77505, serving Pasadena, Deer Park, La Porte, South Houston, Pearland, Friendswood and the greater Houston area.",
  },
  {
    question: "¿Realizan el examen médico de inmigración?",
    answer:
      "Sí, realizamos el examen I-693 con médico autorizado por USCIS, incluyendo vacunas; el formulario sellado se entrega en cuanto están todos los resultados. Aviso: este servicio está temporalmente pausado hasta nuevo aviso.",
    questionEn: "Do you perform the immigration medical exam?",
    answerEn:
      "Yes, we perform the I-693 exam with a USCIS-authorized physician, including vaccines; the sealed form is handed over as soon as all results are in. Notice: this service is temporarily paused until further notice.",
  },
  {
    question: "¿Son un centro de salud y una clínica abierta para hispanos?",
    answer:
      "Sí. En Spencer Hwy, Pasadena, somos una clínica latina abierta para hispanos y un centro de salud de atención médica familiar, en el área de Houston, donde tu salud es nuestra prioridad. La consulta médica inicial es gratis (los exámenes y el tratamiento se pagan aparte), no hace falta cita ni seguro, y si prefieres una hora fija, programa tu cita hoy por teléfono. Atención médica confiable con doctores hispanos que hablan tu idioma.",
    questionEn: "Are you a health center and a clinic open to Hispanic patients?",
    answerEn:
      "Yes. On Spencer Hwy in Pasadena, we are a Latino clinic open to the Hispanic community and a family health center in the Houston area, where your health is our priority. The first medical visit is free (tests and treatment are paid separately), no appointment or insurance is needed, and if you would rather have a set time, schedule your appointment today by phone. Reliable medical care with Hispanic doctors who speak your language.",
  },
];
