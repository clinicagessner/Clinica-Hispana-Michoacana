import type { Locale } from "@/i18n/config";

export type { Locale };

export type ServiceCategory =
  | "medicina-general"
  | "salud-mujer"
  | "examenes"
  | "laboratorio"
  | "tratamientos";

/**
 * Servicio médico. Campos bilingües: el español es la base y cada campo
 * tiene su variante `*En`. La localización se resuelve con
 * `getLocalizedService` (fallback a español si falta el inglés).
 */
export interface Service {
  slug: string;
  order: number;
  category: ServiceCategory;
  /** Nombre de icono de lucide-react (PascalCase). */
  icon: string;
  highlighted?: boolean;

  // Español (base)
  title: string;
  shortDescription: string;
  description: string;
  keywords: string[];
  features: string[];
  longDescription: string;

  // Inglés
  titleEn: string;
  shortDescriptionEn: string;
  descriptionEn: string;
  keywordsEn: string[];
  featuresEn: string[];
  longDescriptionEn: string;
}

/** Servicio ya resuelto a un locale concreto. */
export interface LocalizedService {
  slug: string;
  order: number;
  category: ServiceCategory;
  icon: string;
  highlighted: boolean;
  title: string;
  shortDescription: string;
  description: string;
  keywords: string[];
  features: string[];
  longDescription: string;
}

/** DTO ligero para tarjetas (sin longDescription, seguro de serializar al cliente). */
export interface ServiceCardData {
  slug: string;
  title: string;
  shortDescription: string;
  icon: string;
  category: ServiceCategory;
  categoryLabel: string;
  /** Path de la foto de fondo (solo si el servicio ya tiene imagen). */
  image?: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
  questionEn: string;
  answerEn: string;
}

export interface LocalizedFaq {
  question: string;
  answer: string;
}

export interface Testimonial {
  author: string;
  rating: number;
  text: string;
  textEn: string;
  relativeTime?: string;
}

export interface BlogFrontmatter {
  title: string;
  description: string;
  date: string;
  /** Última edición real del contenido; alimenta el lastmod del sitemap. */
  dateModified?: string;
  /** Solo para <title>/<meta>: el H1 sigue siendo `title`. Para recortar a ≤60/≤155. */
  metaTitle?: string;
  metaDescription?: string;
  author: string;
  category: string;
  cover: string;
  coverAlt: string;
  keywords?: string[];
  /** Servicios que trata el post (slugs), además de los que enlaza en el cuerpo. */
  services?: string[];
}

export interface BlogPost extends BlogFrontmatter {
  slug: string;
  content: string;
  readingMinutes: number;
  /** true si ya existe la imagen de portada en /images/blog/<slug>.webp */
  hasCover: boolean;
}

export interface NavLink {
  key: string;
  href: string;
}

export interface Promotion {
  slug: string;
  title: string;
  titleEn: string;
  /** Precio mostrado en texto (el precio "oficial" vive en el flyer). null si no aplica. */
  price: string | null;
  blurb: string;
  blurbEn: string;
  includes: string[];
  includesEn: string[];
  alt: string;
  altEn: string;
  /** Último día de la promo (AAAA-MM-DD, hora de Houston). Pasado ese día deja de mostrarse en el próximo build. */
  validUntil?: string;
  /** Botón de WhatsApp del diálogo: número E.164 sin "+", texto prellenado y etiqueta del botón. */
  whatsapp?: { number: string; text: string; label: string; labelEn: string };
}

export interface LocalizedPromotion {
  slug: string;
  title: string;
  price: string | null;
  blurb: string;
  includes: string[];
  alt: string;
  /** Ruta del flyer: /images/promotions/<slug>.webp */
  image: string;
  /** Botón de WhatsApp del diálogo (null si la promo no lo lleva). */
  whatsapp: { url: string; label: string } | null;
}
