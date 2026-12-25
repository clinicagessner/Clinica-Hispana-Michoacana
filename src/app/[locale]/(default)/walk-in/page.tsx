import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import {
  Clock,
  DoorOpen,
  HeartHandshake,
  Phone,
  Navigation,
  Wallet,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/animations/reveal";
import { FaqAccordion } from "@/components/shared/faq-accordion";
import { JsonLdBreadcrumb, JsonLdClinicRef, JsonLdFaqPage } from "@/components/seo/json-ld";
import { CONTACT_INFO } from "@/lib/constants";
import { absoluteUrl, buildAlternates } from "@/lib/seo";
import { ctaButton } from "@/lib/button-styles";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types";

// COPY local bilingüe (sin message keys), propio de esta landing.
const COPY = {
  "es": {
    "metaTitle": "Clínica Hispana Sin Cita en Pasadena - Walk-in en Español",
    "metaDescription": "Atención médica sin cita previa en Pasadena, en español y con precios accesibles, sin necesidad de seguro. Abierto de lunes a sábado de 9 AM a 9 PM y domingo de 9 AM a 7 PM.",
    "eyebrow": "Pasadena, TX · llegue cuando guste",
    "title": "Médico sin cita en Spencer Hwy, Pasadena",
    "subtitle": "Si amaneció con malestar, no espere a que le den turno. Clínica Hispana Nueva Salud Michoacana recibe pacientes de lunes a sábado de 9 AM a 9 PM y domingo de 9 AM a 7 PM, aunque no tenga seguro, y todo se le explica en español.",
    "call": "Llamar ahora",
    "directions": "Cómo llegar",
    "benefitsTitle": "Ventajas para su familia",
    "benefits": [
      {
        "title": "Turno al llegar",
        "body": "Usted llega, toma su lugar y lo llamamos."
      },
      {
        "title": "Costos a la vista",
        "body": "Pregunte el precio en recepción antes de decidir."
      },
      {
        "title": "Personal hispano",
        "body": "Nadie tiene que traducirle nada."
      },
      {
        "title": "Siete días",
        "body": "Lunes a sábado de 9 AM a 9 PM y domingo de 9 AM a 7 PM."
      }
    ],
    "stepsTitle": "Así de sencillo",
    "steps": [
      {
        "n": "1",
        "title": "Preséntese en recepción",
        "body": "Traiga una identificación y la lista de sus medicinas, si toma alguna."
      },
      {
        "n": "2",
        "title": "Pase a consulta",
        "body": "El médico lo examina y pide análisis solo si hacen falta."
      },
      {
        "n": "3",
        "title": "Llévese su plan",
        "body": "Tratamiento, receta y fecha de control, por escrito."
      }
    ],
    "faqTitle": "Preguntas frecuentes",
    "faqs": [
      {
        "question": "¿Tengo que apartar turno por teléfono?",
        "answer": "No hace falta. Atendemos conforme van llegando, de lunes a sábado de 9 AM a 9 PM y domingo de 9 AM a 7 PM."
      },
      {
        "question": "¿Cuánto cuesta si no cuento con seguro?",
        "answer": "Depende de la consulta; en recepción le dan el precio antes de atenderlo."
      },
      {
        "question": "¿Qué atienden sin cita?",
        "answer": "Resfriados, infecciones, heridas menores, exámenes físicos, laboratorio y seguimiento de diabetes o presión."
      }
    ],
    "finalTitle": "Lo esperamos en Pasadena, sin turno previo.",
    "finalBody": "6500 Spencer Hwy Ste 180, Pasadena, TX 77505"
  },
  "en": {
    "metaTitle": "Hispanic Walk-in Clinic in Pasadena - No Appointment, Spanish",
    "metaDescription": "Walk-in medical care in Pasadena, in Spanish, with affordable pricing, no insurance required. Open Monday to Saturday, from 9 AM to 9 PM and Sunday from 9 AM to 7 PM.",
    "eyebrow": "Pasadena, TX · come when you like",
    "title": "Walk-in doctor on Spencer Hwy, Pasadena",
    "subtitle": "Woke up feeling sick? Don't wait for a slot. Clínica Hispana Nueva Salud Michoacana receives patients Monday to Saturday from 9 AM to 9 PM and Sunday from 9 AM to 7 PM, even without insurance, and everything is explained in Spanish.",
    "call": "Call now",
    "directions": "Get directions",
    "benefitsTitle": "Advantages for your family",
    "benefits": [
      {
        "title": "A turn on arrival",
        "body": "You arrive, take your place and we call you."
      },
      {
        "title": "Costs in plain view",
        "body": "Ask the price at the front desk before deciding."
      },
      {
        "title": "Hispanic staff",
        "body": "Nobody has to translate for you."
      },
      {
        "title": "Seven days",
        "body": "Monday to Saturday from 9 AM to 9 PM and Sunday from 9 AM to 7 PM."
      }
    ],
    "stepsTitle": "That simple",
    "steps": [
      {
        "n": "1",
        "title": "Check in at the desk",
        "body": "Bring an ID and your medication list, if you take any."
      },
      {
        "n": "2",
        "title": "Go in for the visit",
        "body": "The physician examines you and orders tests only when needed."
      },
      {
        "n": "3",
        "title": "Take your plan home",
        "body": "Treatment, prescription and follow-up date, in writing."
      }
    ],
    "faqTitle": "Frequently asked questions",
    "faqs": [
      {
        "question": "Do I have to reserve a turn by phone?",
        "answer": "No need. We see people as they arrive, Monday to Saturday from 9 AM to 9 PM and Sunday from 9 AM to 7 PM."
      },
      {
        "question": "What does it cost if I'm uninsured?",
        "answer": "It depends on the visit; the front desk gives you the price beforehand."
      },
      {
        "question": "What do you treat on a walk-in basis?",
        "answer": "Colds, infections, minor wounds, physicals, lab work and diabetes or blood pressure follow-up."
      }
    ],
    "finalTitle": "We'll be waiting in Pasadena, no slot required.",
    "finalBody": "6500 Spencer Hwy Ste 180, Pasadena, TX 77505"
  }
} as const;

const BENEFIT_ICONS = [DoorOpen, Wallet, HeartHandshake, Clock];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const c = COPY[locale === "en" ? "en" : "es"];
  return {
    title: c.metaTitle,
    description: c.metaDescription,
    alternates: buildAlternates("/walk-in", locale as Locale),
  };
}

export default async function WalkInPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const loc = locale as Locale;
  const c = COPY[loc === "en" ? "en" : "es"];

  return (
    <>
      {/* Referencia a la clínica; el nodo completo vive en la home (B0.14). */}
      <JsonLdClinicRef locale={locale as Locale} />
      <JsonLdBreadcrumb
        items={[
          { name: "Home", url: absoluteUrl("/", loc) },
          { name: c.eyebrow, url: absoluteUrl("/walk-in", loc) },
        ]}
      />
      <JsonLdFaqPage
        faqs={c.faqs.map((f) => ({ question: f.question, answer: f.answer }))}
      />

      {/* Hero editorial */}
      <section className="relative isolate overflow-hidden bg-sand-bg py-16 lg:py-24">
        <div
          aria-hidden
          className="cross-pattern pointer-events-none absolute -right-16 -top-16 -z-10 h-104 w-104 text-blue-primary/15"
        />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <span className="eyebrow justify-center">{c.eyebrow}</span>
            <h1 className="mx-auto mt-5 max-w-3xl font-heading text-4xl font-black leading-[1.02] tracking-tight text-ink sm:text-5xl lg:text-6xl">
              {c.title}
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-muted">
              {c.subtitle}
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={`tel:${CONTACT_INFO.phone}`}
                className={cn(ctaButton({ variant: "red", size: "lg" }))}
              >
                <Phone className="h-5 w-5" />
                {c.call}
              </a>
              <a
                href={CONTACT_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(ctaButton({ variant: "outline", size: "lg" }))}
              >
                <Navigation className="h-5 w-5" />
                {c.directions}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Beneficios */}
      <section className="bg-background py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-heading text-3xl font-black tracking-tight text-ink sm:text-4xl">
            {c.benefitsTitle}
          </h2>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {c.benefits.map((b, i) => {
              const Icon = BENEFIT_ICONS[i];
              return (
                <Reveal key={b.title} delay={i * 70}>
                  <div className="h-full rounded-2xl border border-blue-deep/10 bg-sand-bg p-6 transition-colors hover:border-red-accent/40">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-teal-bg text-teal-deep">
                      <Icon className="h-6 w-6" />
                    </span>
                    <h3 className="mt-4 font-heading text-lg font-bold text-ink">
                      {b.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-muted">
                      {b.body}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Cómo funciona */}
      <section className="bg-sand-bg py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-heading text-3xl font-black tracking-tight text-ink sm:text-4xl">
            {c.stepsTitle}
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {c.steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 80}>
                <div className="relative h-full overflow-hidden rounded-2xl border border-blue-deep/10 bg-white p-7">
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -right-2 -top-3 select-none font-heading text-7xl font-black leading-none text-blue-deep/5"
                  >
                    {s.n}
                  </span>
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-red-bg font-heading text-lg font-black text-red-accent">
                    {s.n}
                  </span>
                  <h3 className="mt-4 font-heading text-lg font-bold text-ink">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-muted">
                    {s.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-background py-20 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-heading text-3xl font-black tracking-tight text-ink sm:text-4xl">
            {c.faqTitle}
          </h2>
          <div className="frame-card mt-8 px-6 py-2 shadow-sm">
            <FaqAccordion
              items={c.faqs.map((f) => ({ question: f.question, answer: f.answer }))}
            />
          </div>
        </div>
      </section>

      {/* CTA final navy */}
      <section className="bg-background pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative isolate overflow-hidden rounded-3xl bg-blue-deep px-6 py-12 text-center text-sky-bg shadow-2xl shadow-blue-deep/20 sm:px-10">
            <div
              aria-hidden
              className="cross-pattern pointer-events-none absolute inset-0 -z-10 text-white/5"
            />
            <h2 className="font-heading text-2xl font-bold text-white sm:text-3xl">
              {c.finalTitle}
            </h2>
            <p className="mt-3 text-sky-bg/80">{c.finalBody}</p>
            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={`tel:${CONTACT_INFO.phone}`}
                className={cn(ctaButton({ variant: "red", size: "lg" }))}
              >
                <Phone className="h-5 w-5" />
                {CONTACT_INFO.phoneDisplay}
              </a>
              <Link
                href="/services"
                className={cn(ctaButton({ variant: "white", size: "lg" }))}
              >
                {loc === "en" ? "View services" : "Ver servicios"}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
