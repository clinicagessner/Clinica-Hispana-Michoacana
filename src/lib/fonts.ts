import localFont from "next/font/local";

// Fuentes alojadas en el repositorio (src/fonts, licencia SIL OFL): la compilación no
// depende de Google Fonts. Son los archivos variables del subconjunto latino que servía
// Google; next/font exige valores literales, por eso el rango Unicode se repite.
// Las fuentes provisionales ("… Fallback") están en globals.css: las medidas que calcula
// next/font/local son otras y provocarían saltos al cargar. Sus nombres no pueden llevar
// números sueltos: next/font los escribe sin comillas y la variable dejaría de ser válida.

// Bricolage Grotesque → titulares (variable --font-bricolage). Grotesca
// contemporánea con carácter: identidad moderna y cercana, distinta a una
// serif editorial. Google la publicaba con font-stretch: 100%; se conserva.
export const bricolage = localFont({
  src: "../fonts/bricolage-grotesque-latin-variable.woff2",
  weight: "400 800",
  style: "normal",
  variable: "--font-bricolage",
  display: "swap",
  preload: true,
  adjustFontFallback: false,
  fallback: ["Bricolage Grotesque Fallback"],
  declarations: [
    { prop: "font-stretch", value: "100%" },
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});

// DM Sans → cuerpo (variable --font-dmsans). Geométrica humanista, muy legible
// y amable; pareja limpia para la grotesca de los titulares.
export const dmSans = localFont({
  src: "../fonts/dm-sans-latin-variable.woff2",
  weight: "300 700",
  style: "normal",
  variable: "--font-dmsans",
  display: "swap",
  preload: true,
  adjustFontFallback: false,
  fallback: ["DM Sans Fallback"],
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});

// Clase combinada para aplicar en <html>
export const fontVariables = `${bricolage.variable} ${dmSans.variable}`;
